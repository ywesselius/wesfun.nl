<?php
/**
 * wesfun.nl — Live Cloud & Service Outage Monitor voor Vimexx (PHP)
 * Haalt parallel (curl_multi) live status op van Microsoft 365, Azure, Azure DevOps,
 * GitHub & Copilot, Google Cloud/Gemini, Cloudflare, OpenAI, Anthropic en Vimexx.
 * 5 minuten server-side cache, fallback naar ../status.json.
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: public, max-age=120');

$cacheFile = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'wesfun_cloud_status_cache_v1.json';
$cacheTtlSeconds = 300; // 5 minuten
$minRefreshInterval = 30;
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

$targets = [
    'm365_posts' => 'https://status.cloud.microsoft/api/posts/mac',
    'm365_rss' => 'https://status.cloud.microsoft/api/feed/mac',
    'azure_rss' => 'https://rssfeed.azure.status.microsoft/en-us/status/feed/',
    'azure_devops' => 'https://status.dev.azure.com/_apis/status/health?api-version=7.1-preview.1',
    'github' => 'https://www.githubstatus.com/api/v2/summary.json',
    'google_cloud' => 'https://status.cloud.google.com/incidents.json',
    'cloudflare' => 'https://www.cloudflarestatus.com/api/v2/summary.json',
    'openai' => 'https://status.openai.com/api/v2/summary.json',
    'anthropic' => 'https://status.anthropic.com/api/v2/summary.json',
    'atlassian' => 'https://status.atlassian.com/api/v2/summary.json',
];

function fetchAllParallel(array $urls): array
{
    $results = [];

    if (function_exists('curl_multi_init')) {
        $mh = curl_multi_init();
        $handles = [];

        foreach ($urls as $key => $url) {
            $ch = curl_init($url);
            curl_setopt_array($ch, [
                CURLOPT_RETURNTRANSFER => true,
                CURLOPT_FOLLOWLOCATION => true,
                CURLOPT_MAXREDIRS => 4,
                CURLOPT_CONNECTTIMEOUT => 3,
                CURLOPT_TIMEOUT => 6,
                CURLOPT_USERAGENT => 'wesfun.nl-status-monitor/1.0 (+https://wesfun.nl)',
            ]);
            curl_multi_add_handle($mh, $ch);
            $handles[$key] = $ch;
        }

        do {
            $status = curl_multi_exec($mh, $active);
            if ($active) {
                curl_multi_select($mh, 0.5);
            }
        } while ($active && $status === CURLM_OK);

        foreach ($handles as $key => $ch) {
            $code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
            $body = curl_multi_getcontent($ch);
            $results[$key] = ($code >= 200 && $code < 400 && is_string($body) && trim($body) !== '') ? $body : null;
            curl_multi_remove_handle($mh, $ch);
            curl_close($ch);
        }

        curl_multi_close($mh);
        return $results;
    }

    $ctx = stream_context_create([
        'http' => [
            'timeout' => 5,
            'header' => "User-Agent: wesfun.nl-status-monitor/1.0\r\n",
        ],
    ]);
    foreach ($urls as $key => $url) {
        $body = @file_get_contents($url, false, $ctx);
        $results[$key] = (is_string($body) && trim($body) !== '') ? $body : null;
    }

    return $results;
}

function cleanText(string $html): string
{
    $decoded = html_entity_decode($html, ENT_QUOTES | ENT_HTML5, 'UTF-8');
    return trim((string) preg_replace('/\s+/', ' ', strip_tags($decoded)));
}

function mapStatuspageIndicator(string $indicator): string
{
    switch (strtolower($indicator)) {
        case 'none':
            return 'operational';
        case 'minor':
            return 'degraded';
        case 'major':
        case 'critical':
            return 'outage';
        case 'maintenance':
            return 'maintenance';
        default:
            return 'unknown';
    }
}

function parseStatuspage(?string $raw, string $id, string $name, string $category, string $url): array
{
    if ($raw === null) {
        return ['id' => $id, 'name' => $name, 'category' => $category, 'url' => $url, 'status' => 'unknown', 'detail' => '', 'incidents' => []];
    }
    $data = json_decode($raw, true);
    if (!is_array($data)) {
        return ['id' => $id, 'name' => $name, 'category' => $category, 'url' => $url, 'status' => 'unknown', 'detail' => '', 'incidents' => []];
    }

    $indicator = (string) ($data['status']['indicator'] ?? 'unknown');
    $status = mapStatuspageIndicator($indicator);
    $desc = (string) ($data['status']['description'] ?? 'All Systems Operational');

    $incidents = [];
    if (isset($data['incidents']) && is_array($data['incidents'])) {
        foreach (array_slice($data['incidents'], 0, 3) as $inc) {
            $incidents[] = [
                'title' => (string) ($inc['name'] ?? 'Active incident'),
                'impact' => (string) ($inc['impact'] ?? $indicator),
                'status' => (string) ($inc['status'] ?? 'investigating'),
                'url' => (string) ($inc['shortlink'] ?? $url),
                'updatedAt' => $inc['updated_at'] ?? $inc['created_at'] ?? null,
            ];
        }
    }

    $degraded = [];
    if (isset($data['components']) && is_array($data['components'])) {
        foreach ($data['components'] as $c) {
            if (!empty($c['status']) && $c['status'] !== 'operational' && !empty($c['name'])) {
                $degraded[] = (string) $c['name'];
                if (count($degraded) >= 3) {
                    break;
                }
            }
        }
    }

    $detail = $incidents[0]['title'] ?? (count($degraded) > 0 ? implode(', ', $degraded) : $desc);

    return [
        'id' => $id,
        'name' => $name,
        'category' => $category,
        'url' => $url,
        'status' => $status,
        'detail' => $detail,
        'incidents' => $incidents,
    ];
}

function parseRssStatus(?string $raw, string $id, string $name, string $category, string $url, string $okDetail): array
{
    if ($raw === null) {
        return ['id' => $id, 'name' => $name, 'category' => $category, 'url' => $url, 'status' => 'unknown', 'detail' => '', 'incidents' => []];
    }
    libxml_use_internal_errors(true);
    $xml = simplexml_load_string($raw, 'SimpleXMLElement', LIBXML_NOCDATA);
    if ($xml === false) {
        return ['id' => $id, 'name' => $name, 'category' => $category, 'url' => $url, 'status' => 'unknown', 'detail' => '', 'incidents' => []];
    }

    $active = [];
    if (isset($xml->channel->item)) {
        $checked = 0;
        foreach ($xml->channel->item as $item) {
            if ($checked >= 5) {
                break;
            }
            $checked++;
            $title = cleanText((string) $item->title);
            $desc = cleanText((string) $item->description);
            $ts = strtotime((string) $item->pubDate);
            $isRecent = !$ts || (time() - $ts < 48 * 3600);
            $isResolved = (bool) preg_match('/resolved|mitigated|restored|post-incident/i', $title);
            if ($title !== '' && $isRecent && !$isResolved) {
                $isMajor = (bool) preg_match('/outage|unavailable|down/i', $title . ' ' . $desc);
                $active[] = [
                    'title' => $title,
                    'impact' => $isMajor ? 'major' : 'minor',
                    'status' => 'active',
                    'url' => trim((string) $item->link) ?: $url,
                    'updatedAt' => $ts ? gmdate('c', $ts) : null,
                ];
            }
        }
    }

    $status = 'operational';
    if (count($active) > 0) {
        $status = 'degraded';
        foreach ($active as $inc) {
            if ($inc['impact'] === 'major') {
                $status = 'outage';
                break;
            }
        }
    }

    return [
        'id' => $id,
        'name' => $name,
        'category' => $category,
        'url' => $url,
        'status' => $status,
        'detail' => $active[0]['title'] ?? $okDetail,
        'incidents' => $active,
    ];
}

$rawMap = fetchAllParallel($targets);

// 1. Microsoft 365
$m365 = null;
if ($rawMap['m365_posts'] !== null) {
    $posts = json_decode($rawMap['m365_posts'], true);
    if (is_array($posts)) {
        $list = isset($posts['value']) && is_array($posts['value']) ? $posts['value'] : $posts;
        $active = [];
        foreach ($list as $p) {
            if (!is_array($p)) {
                continue;
            }
            $st = strtolower((string) ($p['Status'] ?? $p['status'] ?? ''));
            if ($st !== '' && strpos($st, 'resolved') === false && strpos($st, 'restored') === false && strpos($st, 'post-incident') === false) {
                $active[] = [
                    'title' => cleanText((string) ($p['Title'] ?? $p['title'] ?? 'Microsoft 365 service issue')),
                    'impact' => 'major',
                    'status' => (string) ($p['Status'] ?? $p['status'] ?? 'active'),
                    'url' => 'https://status.cloud.microsoft',
                    'updatedAt' => $p['LastUpdatedTime'] ?? $p['lastUpdatedTime'] ?? null,
                ];
            }
        }
        $m365 = [
            'id' => 'm365',
            'name' => 'Microsoft 365',
            'category' => 'Microsoft Cloud',
            'url' => 'https://status.cloud.microsoft',
            'status' => count($active) > 0 ? 'outage' : 'operational',
            'detail' => $active[0]['title'] ?? 'No widespread public M365 outages reported',
            'incidents' => array_slice($active, 0, 3),
        ];
    }
}
if ($m365 === null) {
    $m365 = parseRssStatus($rawMap['m365_rss'], 'm365', 'Microsoft 365', 'Microsoft Cloud', 'https://status.cloud.microsoft', 'No widespread public M365 outages reported');
}

// 2. Microsoft Azure
$azure = parseRssStatus($rawMap['azure_rss'], 'azure', 'Microsoft Azure', 'Microsoft Cloud', 'https://azure.status.microsoft', 'All Azure regions & services operational');

// 3. Azure DevOps
$ado = ['id' => 'azure-devops', 'name' => 'Azure DevOps', 'category' => 'Microsoft Cloud', 'url' => 'https://status.dev.azure.com', 'status' => 'unknown', 'detail' => '', 'incidents' => []];
if ($rawMap['azure_devops'] !== null) {
    $adoJson = json_decode($rawMap['azure_devops'], true);
    if (is_array($adoJson)) {
        $health = strtolower((string) ($adoJson['status']['health'] ?? ''));
        $msg = (string) ($adoJson['status']['message'] ?? 'Everything is looking good');
        $st = 'operational';
        if ($health === 'unhealthy') {
            $st = 'outage';
        } elseif ($health === 'degraded' || $health === 'advisory') {
            $st = 'degraded';
        } elseif ($health === '') {
            $st = 'unknown';
        }
        $ado['status'] = $st;
        $ado['detail'] = $msg;
        if ($st === 'outage' || $st === 'degraded') {
            $ado['incidents'] = [[
                'title' => $msg,
                'impact' => $st === 'outage' ? 'major' : 'minor',
                'status' => $health,
                'url' => 'https://status.dev.azure.com',
                'updatedAt' => gmdate('c'),
            ]];
        }
    }
}

// 4. Google Cloud & Gemini
$gcp = ['id' => 'google-cloud', 'name' => 'Google Cloud & Gemini', 'category' => 'AI & Cloud', 'url' => 'https://status.cloud.google.com', 'status' => 'unknown', 'detail' => '', 'incidents' => []];
if ($rawMap['google_cloud'] !== null) {
    $gcpList = json_decode($rawMap['google_cloud'], true);
    if (is_array($gcpList)) {
        $active = [];
        foreach ($gcpList as $inc) {
            if (!is_array($inc) || !empty($inc['end'])) {
                continue;
            }
            $uri = isset($inc['uri']) ? ltrim((string) $inc['uri'], '/') : '';
            $active[] = [
                'title' => (string) ($inc['external_desc'] ?? $inc['service_name'] ?? 'Google Cloud incident'),
                'impact' => (($inc['severity'] ?? '') === 'high') ? 'major' : 'minor',
                'status' => (string) ($inc['status_impact'] ?? 'active'),
                'url' => $uri !== '' ? ('https://status.cloud.google.com/' . $uri) : 'https://status.cloud.google.com',
                'updatedAt' => $inc['modified'] ?? $inc['begin'] ?? null,
            ];
            if (count($active) >= 3) {
                break;
            }
        }
        $hasMajor = false;
        foreach ($active as $a) {
            if ($a['impact'] === 'major') {
                $hasMajor = true;
                break;
            }
        }
        $gcp['status'] = count($active) === 0 ? 'operational' : ($hasMajor ? 'outage' : 'degraded');
        $gcp['detail'] = $active[0]['title'] ?? 'All Google Cloud & Gemini API services operational';
        $gcp['incidents'] = $active;
    }
}

$services = [
    $m365,
    $azure,
    $ado,
    parseStatuspage($rawMap['github'], 'github', 'GitHub & Copilot', 'Dev & AI', 'https://www.githubstatus.com'),
    $gcp,
    parseStatuspage($rawMap['cloudflare'], 'cloudflare', 'Cloudflare', 'DNS & Netwerk', 'https://www.cloudflarestatus.com'),
    parseStatuspage($rawMap['openai'], 'openai', 'OpenAI / ChatGPT', 'AI', 'https://status.openai.com'),
    parseStatuspage($rawMap['anthropic'], 'anthropic', 'Anthropic / Claude', 'AI', 'https://status.anthropic.com'),
    parseStatuspage($rawMap['atlassian'], 'atlassian', 'Atlassian Cloud', 'Dev & Collab', 'https://status.atlassian.com'),
];

$reachable = 0;
$overall = 'operational';
foreach ($services as $svc) {
    if ($svc['status'] !== 'unknown') {
        $reachable++;
    }
    if ($svc['status'] === 'outage') {
        $overall = 'outage';
    } elseif (($svc['status'] === 'degraded' || $svc['status'] === 'maintenance') && $overall !== 'outage') {
        $overall = 'degraded';
    }
}

if ($reachable === 0) {
    $fallbackPath = dirname(__DIR__) . DIRECTORY_SEPARATOR . 'status.json';
    if (is_file($fallbackPath)) {
        $fallback = @file_get_contents($fallbackPath);
        if (is_string($fallback) && $fallback !== '') {
            echo $fallback;
            exit;
        }
    }
}

$payload = json_encode([
    'generatedAt' => gmdate('c'),
    'mode' => 'live',
    'overall' => $overall,
    'services' => $services,
], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);

if (is_string($payload)) {
    @file_put_contents($cacheFile, $payload, LOCK_EX);
    echo $payload;
} else {
    http_response_code(500);
    echo '{"generatedAt":null,"mode":"error","overall":"unknown","services":[]}';
}
