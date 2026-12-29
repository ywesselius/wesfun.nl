#!/usr/bin/env node
/**
 * Haalt actuele storings- en statusinformatie op van Microsoft 365, Azure,
 * Azure DevOps, GitHub & Copilot, Google Cloud/Gemini, Cloudflare, OpenAI,
 * Anthropic/Claude en Atlassian zonder externe npm-packages.
 * Schrijft site/status.json en site/status-data.js.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const siteDir = path.resolve(__dirname, "..", "site");

async function fetchText(url, accept = "application/json, application/xml, text/xml, */*") {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": "wesfun.nl-status-monitor/1.0 (+https://wesfun.nl)",
        Accept: accept
      }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(timeout);
  }
}

function stripHtml(html) {
  return String(html || "")
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function extractTag(block, tagName) {
  const re = new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, "i");
  const m = block.match(re);
  return m ? m[1].trim() : "";
}

function mapStatuspageIndicator(indicator) {
  switch (String(indicator || "").toLowerCase()) {
    case "none":
      return "operational";
    case "minor":
      return "degraded";
    case "major":
    case "critical":
      return "outage";
    case "maintenance":
      return "maintenance";
    default:
      return "unknown";
  }
}

async function checkStatuspage({ id, name, category, url, apiUrl, highlightComponents = [] }) {
  try {
    const raw = await fetchText(apiUrl, "application/json");
    const data = JSON.parse(raw);
    const indicator = data?.status?.indicator || "unknown";
    const status = mapStatuspageIndicator(indicator);
    const description = data?.status?.description || "";
    const activeIncidents = Array.isArray(data?.incidents)
      ? data.incidents.slice(0, 3).map((inc) => ({
          title: inc.name || "Active incident",
          impact: inc.impact || indicator,
          status: inc.status || "investigating",
          url: inc.shortlink || url,
          updatedAt: inc.updated_at || inc.created_at || null
        }))
      : [];

    const degradedComponents = Array.isArray(data?.components)
      ? data.components
          .filter((c) => c.status && c.status !== "operational")
          .filter((c) => highlightComponents.length === 0 || highlightComponents.some((h) => c.name.toLowerCase().includes(h)))
          .slice(0, 3)
          .map((c) => c.name)
      : [];

    return {
      id,
      name,
      category,
      url,
      status,
      detail:
        activeIncidents[0]?.title ||
        (degradedComponents.length > 0 ? degradedComponents.join(", ") : description || "All Systems Operational"),
      incidents: activeIncidents
    };
  } catch (err) {
    console.warn(`[warn] ${name} status check failed: ${err.message}`);
    return {
      id,
      name,
      category,
      url,
      status: "unknown",
      detail: "",
      incidents: []
    };
  }
}

async function checkMicrosoft365() {
  const base = {
    id: "m365",
    name: "Microsoft 365",
    category: "Microsoft Cloud",
    url: "https://status.cloud.microsoft"
  };

  try {
    const raw = await fetchText("https://status.cloud.microsoft/api/posts/mac", "application/json");
    const data = JSON.parse(raw);
    const posts = Array.isArray(data) ? data : Array.isArray(data?.value) ? data.value : [];
    const active = posts.filter((p) => {
      const st = String(p.Status || p.status || "").toLowerCase();
      return st && !st.includes("resolved") && !st.includes("restored") && !st.includes("post-incident");
    });

    if (active.length > 0) {
      const incidents = active.slice(0, 3).map((p) => ({
        title: stripHtml(p.Title || p.title || "Microsoft 365 service issue"),
        impact: "major",
        status: p.Status || p.status || "active",
        url: base.url,
        updatedAt: p.LastUpdatedTime || p.lastUpdatedTime || null
      }));
      return {
        ...base,
        status: "outage",
        detail: incidents[0].title,
        incidents
      };
    }

    return {
      ...base,
      status: "operational",
      detail: "No widespread public M365 outages reported",
      incidents: []
    };
  } catch (err) {
    // Fallback naar officiële M365 RSS feed
    try {
      const xml = await fetchText("https://status.cloud.microsoft/api/feed/mac", "application/rss+xml, application/xml, text/xml");
      const blocks = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
      const active = [];
      for (const block of blocks.slice(0, 5)) {
        const title = stripHtml(extractTag(block, "title"));
        const desc = stripHtml(extractTag(block, "description"));
        const pubDate = extractTag(block, "pubDate");
        const ts = pubDate ? Date.parse(pubDate) : 0;
        const isRecent = ts && Date.now() - ts < 48 * 3600 * 1000;
        const isResolved = /resolved|restored|mitigated|post-incident/i.test(title + " " + desc);
        if (title && isRecent && !isResolved) {
          active.push({
            title,
            impact: "minor",
            status: "active",
            url: stripHtml(extractTag(block, "link")) || base.url,
            updatedAt: ts ? new Date(ts).toISOString() : null
          });
        }
      }
      return {
        ...base,
        status: active.length > 0 ? "degraded" : "operational",
        detail: active[0]?.title || "No widespread public M365 outages reported",
        incidents: active
      };
    } catch (err2) {
      console.warn(`[warn] Microsoft 365 status failed: ${err.message} / ${err2.message}`);
      return { ...base, status: "unknown", detail: "", incidents: [] };
    }
  }
}

async function checkAzureStatus() {
  const base = {
    id: "azure",
    name: "Microsoft Azure",
    category: "Microsoft Cloud",
    url: "https://azure.status.microsoft"
  };

  const urls = [
    "https://rssfeed.azure.status.microsoft/en-us/status/feed/",
    "https://azurecomcdn.azureedge.net/en-us/status/feed/"
  ];

  for (const feedUrl of urls) {
    try {
      const xml = await fetchText(feedUrl, "application/rss+xml, application/xml, text/xml");
      const blocks = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
      const active = [];
      for (const block of blocks.slice(0, 5)) {
        const title = stripHtml(extractTag(block, "title"));
        const desc = stripHtml(extractTag(block, "description"));
        const pubDate = extractTag(block, "pubDate");
        const ts = pubDate ? Date.parse(pubDate) : 0;
        const isRecent = !ts || Date.now() - ts < 48 * 3600 * 1000;
        const isResolved = /resolved|mitigated|restored/i.test(title);
        if (title && isRecent && !isResolved) {
          active.push({
            title,
            impact: /outage|unavailable|down/i.test(title + " " + desc) ? "major" : "minor",
            status: "active",
            url: stripHtml(extractTag(block, "link")) || base.url,
            updatedAt: ts ? new Date(ts).toISOString() : null
          });
        }
      }
      const hasMajor = active.some((i) => i.impact === "major");
      return {
        ...base,
        status: active.length === 0 ? "operational" : hasMajor ? "outage" : "degraded",
        detail: active[0]?.title || "All Azure regions & services operational",
        incidents: active
      };
    } catch (err) {
      console.warn(`[warn] Azure status feed failed (${feedUrl}): ${err.message}`);
    }
  }

  return { ...base, status: "unknown", detail: "", incidents: [] };
}

async function checkAzureDevOps() {
  const base = {
    id: "azure-devops",
    name: "Azure DevOps",
    category: "Microsoft Cloud",
    url: "https://status.dev.azure.com"
  };

  try {
    const raw = await fetchText(
      "https://status.dev.azure.com/_apis/status/health?api-version=7.1-preview.1",
      "application/json"
    );
    const data = JSON.parse(raw);
    const health = String(data?.status?.health || "").toLowerCase();
    const message = data?.status?.message || "";
    let status = "operational";
    if (health === "unhealthy") status = "outage";
    else if (health === "degraded" || health === "advisory") status = "degraded";
    else if (!health) status = "unknown";

    const incidents =
      status === "operational" || status === "unknown"
        ? []
        : [
            {
              title: message || "Azure DevOps service degradation",
              impact: status === "outage" ? "major" : "minor",
              status: health,
              url: base.url,
              updatedAt: new Date().toISOString()
            }
          ];

    return {
      ...base,
      status,
      detail: message || "Everything is looking good",
      incidents
    };
  } catch (err) {
    console.warn(`[warn] Azure DevOps status failed: ${err.message}`);
    return { ...base, status: "unknown", detail: "", incidents: [] };
  }
}

async function checkGoogleCloud() {
  const base = {
    id: "google-cloud",
    name: "Google Cloud & Gemini",
    category: "AI & Cloud",
    url: "https://status.cloud.google.com"
  };

  try {
    const raw = await fetchText("https://status.cloud.google.com/incidents.json", "application/json");
    const list = JSON.parse(raw);
    const active = Array.isArray(list)
      ? list
          .filter((inc) => !inc.end)
          .slice(0, 3)
          .map((inc) => ({
            title: inc.external_desc || inc.service_name || "Google Cloud incident",
            impact: inc.severity === "high" ? "major" : "minor",
            status: inc.status_impact || "active",
            url: inc.uri ? `https://status.cloud.google.com/${inc.uri.replace(/^\/+/, "")}` : base.url,
            updatedAt: inc.modified || inc.begin || null
          }))
      : [];

    const hasMajor = active.some((i) => i.impact === "major");
    return {
      ...base,
      status: active.length === 0 ? "operational" : hasMajor ? "outage" : "degraded",
      detail: active[0]?.title || "All Google Cloud & Gemini API services operational",
      incidents: active
    };
  } catch (err) {
    console.warn(`[warn] Google Cloud status failed: ${err.message}`);
    return { ...base, status: "unknown", detail: "", incidents: [] };
  }
}

async function main() {
  const services = await Promise.all([
    checkMicrosoft365(),
    checkAzureStatus(),
    checkAzureDevOps(),
    checkStatuspage({
      id: "github",
      name: "GitHub & Copilot",
      category: "Dev & AI",
      url: "https://www.githubstatus.com",
      apiUrl: "https://www.githubstatus.com/api/v2/summary.json"
    }),
    checkGoogleCloud(),
    checkStatuspage({
      id: "cloudflare",
      name: "Cloudflare",
      category: "DNS & Netwerk",
      url: "https://www.cloudflarestatus.com",
      apiUrl: "https://www.cloudflarestatus.com/api/v2/summary.json"
    }),
    checkStatuspage({
      id: "openai",
      name: "OpenAI / ChatGPT",
      category: "AI",
      url: "https://status.openai.com",
      apiUrl: "https://status.openai.com/api/v2/summary.json"
    }),
    checkStatuspage({
      id: "anthropic",
      name: "Anthropic / Claude",
      category: "AI",
      url: "https://status.anthropic.com",
      apiUrl: "https://status.anthropic.com/api/v2/summary.json"
    }),
    checkStatuspage({
      id: "atlassian",
      name: "Atlassian Cloud",
      category: "Dev & Collab",
      url: "https://status.atlassian.com",
      apiUrl: "https://status.atlassian.com/api/v2/summary.json"
    })
  ]);

  const reachableCount = services.filter((s) => s.status !== "unknown").length;
  if (reachableCount === 0) {
    console.warn("[warn] Geen status-endpoints bereikbaar; bestaande status-data behouden.");
    return;
  }

  let overall = "operational";
  if (services.some((s) => s.status === "outage")) overall = "outage";
  else if (services.some((s) => s.status === "degraded" || s.status === "maintenance")) overall = "degraded";

  const payload = {
    generatedAt: new Date().toISOString(),
    mode: "snapshot",
    overall,
    services
  };

  for (const s of services) {
    console.log(`[${s.status}] ${s.name}: ${s.detail || "n/a"}`);
  }

  fs.writeFileSync(path.join(siteDir, "status.json"), JSON.stringify(payload, null, 2) + "\n", "utf8");
  fs.writeFileSync(
    path.join(siteDir, "status-data.js"),
    "/* Automatisch gegenereerd door scripts/fetch-status.mjs */\nwindow.WESFUN_STATUS = " +
      JSON.stringify(payload, null, 2) +
      ";\n",
    "utf8"
  );
  console.log(`[done] ${services.length} diensten opgeslagen in site/status.json en site/status-data.js`);
}

main().catch((err) => {
  console.error("[error]", err);
  process.exitCode = 1;
});
