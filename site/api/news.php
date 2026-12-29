<?php
/**
 * wesfun.nl — Live Microsoft 365 & Azure RSS News Aggregator voor Vimexx (PHP)
 * Haalt officiële RSS-feeds op met 30 minuten server-side cache en valt terug op ../news.json.
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: public, max-age=300');

$cacheFile = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'wesfun_m365_news_cache_v1.json';
$cacheTtlSeconds = 1800; // 30 minuten
$minRefreshInterval = 60; // Voorkom spam op ?refresh=1
$forceRefresh = isset($_GET['refresh']) && $_GET['refresh'] === '1';

if (is_file($cacheFile)) {
    $age = time() - (int) filemtime($cacheFile);
    $allowCached = !$forceRefresh ? ($age < $cacheTtlSeconds) : ($age < $minRefreshInterval);
    if ($allowCached) {
        $cached = @file_get_contents($cacheFile);
        if (is_string($cached) && $cached !== '') {
            echo $cached;
            exit;
        }
    }
}

$feeds = [
    [
        'source' => 'M365 Blog',
        'urls' => ['https://www.microsoft.com/en-us/microsoft-365/blog/feed/'],
        'limit' => 6,
    ],
    [
        'source' => 'M365 Roadmap',
        'urls' => [
            'https://www.microsoft.com/releasecommunications/api/v2/m365/rss',
            'https://www.microsoft.com/en-us/microsoft-365/RoadmapFeatureRSS',
        ],
        'limit' => 6,
    ],
    [
        'source' => 'Azure Updates',
        'urls' => [
            'https://www.microsoft.com/releasecommunications/api/v2/azure/rss',
            'https://azure.microsoft.com/en-us/blog/feed/',
        ],
        'limit' => 6,
    ],
    [
        'source' => 'Office 365 for IT Pros',
        'urls' => ['https://office365itpros.com/feed/'],
        'limit' => 6,
    ],
    [
        'source' => 'Practical 365',
        'urls' => ['https://practical365.com/feed/'],
        'limit' => 6,
    ],
];

function fetchRemoteXml(string $url): ?string
{
    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_FOLLOWLOCATION => true,
            CURLOPT_MAXREDIRS => 4,
            CURLOPT_CONNECTTIMEOUT => 4,
            CURLOPT_TIMEOUT => 7,
            CURLOPT_USERAGENT => 'wesfun.nl-news-aggregator/1.0 (+https://wesfun.nl)',
            CURLOPT_HTTPHEADER => ['Accept: application/rss+xml, application/atom+xml, application/xml, text/xml'],
        ]);
        $body = curl_exec($ch);
        $status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);
        if (is_string($body) && $status >= 200 && $status < 400 && trim($body) !== '') {
            return $body;
        }
        return null;
    }

    $ctx = stream_context_create([
        'http' => [
            'timeout' => 6,
            'header' => "User-Agent: wesfun.nl-news-aggregator/1.0\r\n",
        ],
    ]);
    $body = @file_get_contents($url, false, $ctx);
    return is_string($body) && trim($body) !== '' ? $body : null;
}

function cleanText(string $html, int $maxLen = 220): string
{
    $decoded = html_entity_decode($html, ENT_QUOTES | ENT_HTML5, 'UTF-8');
    $stripped = trim((string) preg_replace('/\s+/', ' ', strip_tags($decoded)));
    if (mb_strlen($stripped, 'UTF-8') > $maxLen) {
        $cut = mb_substr($stripped, 0, $maxLen - 3, 'UTF-8');
        $stripped = preg_replace('/\s+\S*$/u', '', $cut) . '...';
    }
    return $stripped;
}

function parseFeed(string $xmlString, string $source, int $limit): array
{
    libxml_use_internal_errors(true);
    $xml = simplexml_load_string($xmlString, 'SimpleXMLElement', LIBXML_NOCDATA);
    if ($xml === false) {
        return [];
    }

    $items = [];

    if (isset($xml->channel->item)) {
        foreach ($xml->channel->item as $entry) {
            if (count($items) >= $limit) {
                break;
            }
            $title = cleanText((string) $entry->title, 180);
            $url = trim((string) $entry->link);
            if ($title === '' || !preg_match('#^https?://#i', $url)) {
                continue;
            }
            if ($source === 'M365 Roadmap' && preg_match('/\b(GCC High|GCC|DoD)\b/i', $title)) {
                continue;
            }
            $ts = strtotime((string) $entry->pubDate);
            $publishedAt = $ts ? gmdate('c', $ts) : gmdate('c');
            $summary = cleanText((string) $entry->description, 220);

            $items[] = [
                'title' => $title,
                'url' => $url,
                'source' => $source,
                'publishedAt' => $publishedAt,
                'summary' => $summary,
            ];
        }
    } elseif (isset($xml->entry)) {
        foreach ($xml->entry as $entry) {
            if (count($items) >= $limit) {
                break;
            }
            $title = cleanText((string) $entry->title, 180);
            $url = '';
            if (isset($entry->link)) {
                foreach ($entry->link as $lnk) {
                    $attrs = $lnk->attributes();
                    if (isset($attrs['href'])) {
                        $url = trim((string) $attrs['href']);
                        break;
                    }
                }
            }
            if ($title === '' || !preg_match('#^https?://#i', $url)) {
                continue;
            }
            if ($source === 'M365 Roadmap' && preg_match('/\b(GCC High|GCC|DoD)\b/i', $title)) {
                continue;
            }
            $rawDate = (string) ($entry->published ?: $entry->updated);
            $ts = strtotime($rawDate);
            $publishedAt = $ts ? gmdate('c', $ts) : gmdate('c');
            $summary = cleanText((string) ($entry->summary ?: $entry->content), 220);

            $items[] = [
                'title' => $title,
                'url' => $url,
                'source' => $source,
                'publishedAt' => $publishedAt,
                'summary' => $summary,
            ];
        }
    }

    return $items;
}

$allItems = [];
$seen = [];

foreach ($feeds as $feed) {
    foreach ($feed['urls'] as $url) {
        $xml = fetchRemoteXml($url);
        if ($xml === null) {
            continue;
        }
        $parsed = parseFeed($xml, $feed['source'], $feed['limit']);
        if (count($parsed) > 0) {
            foreach ($parsed as $item) {
                $key = strtolower($item['url']);
                if (isset($seen[$key])) {
                    continue;
                }
                $seen[$key] = true;
                $allItems[] = $item;
            }
            break;
        }
    }
}

if (count($allItems) === 0) {
    $fallbackPath = dirname(__DIR__) . DIRECTORY_SEPARATOR . 'news.json';
    if (is_file($fallbackPath)) {
        $fallback = @file_get_contents($fallbackPath);
        if (is_string($fallback) && $fallback !== '') {
            echo $fallback;
            exit;
        }
    }
}

usort($allItems, static function (array $a, array $b): int {
    return strtotime($b['publishedAt']) <=> strtotime($a['publishedAt']);
});

$payload = json_encode([
    'generatedAt' => gmdate('c'),
    'mode' => 'live',
    'items' => array_slice($allItems, 0, 30),
], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);

if (is_string($payload)) {
    @file_put_contents($cacheFile, $payload, LOCK_EX);
    echo $payload;
} else {
    http_response_code(500);
    echo '{"generatedAt":null,"mode":"error","items":[]}';
}
