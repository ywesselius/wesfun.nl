#!/usr/bin/env node
/**
 * Haalt het laatste Microsoft 365 & Azure nieuws op uit officiële RSS-feeds
 * en schrijft site/news.json en site/news-data.js zonder externe npm-packages.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const siteDir = path.resolve(__dirname, "..", "site");

const FEEDS = [
  {
    source: "M365 Blog",
    url: "https://www.microsoft.com/en-us/microsoft-365/blog/feed/",
    limit: 6
  },
  {
    source: "M365 Roadmap",
    url: "https://www.microsoft.com/releasecommunications/api/v2/m365/rss",
    fallbackUrl: "https://www.microsoft.com/en-us/microsoft-365/RoadmapFeatureRSS",
    limit: 6
  },
  {
    source: "Azure Updates",
    url: "https://www.microsoft.com/releasecommunications/api/v2/azure/rss",
    fallbackUrl: "https://azure.microsoft.com/en-us/blog/feed/",
    limit: 6
  },
  {
    source: "Office 365 for IT Pros",
    url: "https://office365itpros.com/feed/",
    limit: 6
  },
  {
    source: "Practical 365",
    url: "https://practical365.com/feed/",
    limit: 6
  }
];

function decodeEntities(str) {
  return String(str || "")
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, num) => String.fromCharCode(Number(num)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
}

function stripHtml(html) {
  return decodeEntities(html)
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractTag(block, tagName) {
  const re = new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, "i");
  const match = block.match(re);
  return match ? match[1].trim() : "";
}

function extractAtomLink(block) {
  const match = block.match(/<link[^>]*href=["']([^"']+)["'][^>]*>/i);
  return match ? decodeEntities(match[1].trim()) : "";
}

function parseFeedXml(xml, source, limit) {
  const items = [];
  const isAtom = /<feed[\s>]/i.test(xml) && !/<rss[\s>]/i.test(xml);
  const pattern = isAtom ? /<entry\b[\s\S]*?<\/entry>/gi : /<item\b[\s\S]*?<\/item>/gi;
  const blocks = xml.match(pattern) || [];

  for (const block of blocks) {
    if (items.length >= limit) break;

    const title = stripHtml(extractTag(block, "title"));
    const rawLink = isAtom ? extractAtomLink(block) : stripHtml(extractTag(block, "link"));
    const rawDate =
      extractTag(block, "pubDate") ||
      extractTag(block, "published") ||
      extractTag(block, "updated") ||
      extractTag(block, "dc:date");
    const rawDesc =
      extractTag(block, "description") ||
      extractTag(block, "summary") ||
      extractTag(block, "content:encoded") ||
      extractTag(block, "content");

    if (!title || !rawLink || !/^https?:\/\//i.test(rawLink)) continue;
    if (source === "M365 Roadmap" && /\b(GCC High|GCC|DoD)\b/i.test(title)) continue;

    let publishedAt = new Date().toISOString();
    if (rawDate) {
      const parsed = new Date(stripHtml(rawDate));
      if (!Number.isNaN(parsed.getTime())) {
        publishedAt = parsed.toISOString();
      }
    }

    let summary = stripHtml(rawDesc);
    if (summary.length > 220) {
      summary = summary.slice(0, 217).replace(/\s+\S*$/, "") + "...";
    }

    items.push({
      title,
      url: rawLink,
      source,
      publishedAt,
      summary
    });
  }

  return items;
}

async function fetchXml(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": "wesfun.nl-news-aggregator/1.0 (+https://wesfun.nl)",
        Accept: "application/rss+xml, application/atom+xml, application/xml, text/xml;q=0.9, */*;q=0.8"
      }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchFeed(feed) {
  const urls = [feed.url, feed.fallbackUrl].filter(Boolean);
  for (const url of urls) {
    try {
      const xml = await fetchXml(url);
      const parsed = parseFeedXml(xml, feed.source, feed.limit);
      if (parsed.length > 0) {
        console.log(`[ok] ${feed.source}: ${parsed.length} items (${url})`);
        return parsed;
      }
    } catch (err) {
      console.warn(`[warn] ${feed.source} failed (${url}): ${err.message}`);
    }
  }
  return [];
}

async function main() {
  const results = await Promise.all(FEEDS.map(fetchFeed));
  const seen = new Set();
  const allItems = [];

  for (const batch of results) {
    for (const item of batch) {
      const key = item.url.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      allItems.push(item);
    }
  }

  allItems.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

  const jsonPath = path.join(siteDir, "news.json");
  const jsPath = path.join(siteDir, "news-data.js");

  if (allItems.length === 0) {
    console.warn("[warn] Geen nieuwe feeds opgehaald; bestaande news-data behouden.");
    return;
  }

  const payload = {
    generatedAt: new Date().toISOString(),
    mode: "snapshot",
    items: allItems.slice(0, 30)
  };

  fs.writeFileSync(jsonPath, JSON.stringify(payload, null, 2) + "\n", "utf8");
  fs.writeFileSync(
    jsPath,
    "/* Automatisch gegenereerd door scripts/fetch-news.mjs */\nwindow.WESFUN_NEWS = " +
      JSON.stringify(payload, null, 2) +
      ";\n",
    "utf8"
  );

  console.log(`[done] ${payload.items.length} artikelen opgeslagen in site/news.json en site/news-data.js`);
}

main().catch((err) => {
  console.error("[error]", err);
  process.exitCode = 1;
});
