(function () {
  "use strict";

  const STORAGE_KEYS = {
    theme: "wesfun_theme",
    lang: "wesfun_lang",
    viewMode: "wesfun_view_mode",
    customState: "wesfun_links_state_v1"
  };

  const I18N = {
    nl: {
      pageTitle: "wesfun.nl — M365, Azure, GitHub & AI Hub",
      skipToContent: "Direct naar inhoud",
      navHub: "Hub",
      navStatus: "Status",
      navNews: "M365 Nieuws",
      cliCheatsheet: "CLI & Scripts",
      addLink: "Link toevoegen",
      linksHeading: "Cloud, M365 & AI Hub",
      manageLinks: "Beheer & Sync",
      quickLaunchLabel: "Dagelijkse stack",
      viewCards: "Kaarten",
      viewCompact: "Compact",
      searchPlaceholder: "Zoek op tool, portaal, AI, tag of domein...",
      allCategory: "Alle",
      pinnedCategory: "Favorieten",
      newCategoryOption: "+ Nieuwe categorie...",
      localChangesBanner: "Je hebt eigen wijzigingen opgeslagen in deze browser. Gebruik \"Beheer & Sync\" om ze permanent in GitHub op te slaan.",
      syncNow: "Exporteren",
      noResultsTitle: "Geen links gevonden",
      noResultsDesc: "Pas je zoekterm of categoriefilter aan, of voeg een nieuwe link toe.",
      clearFilters: "Filters wissen",
      statusHeading: "Outage & Service Status",
      statusSubtitle: "Realtime overzicht van Microsoft 365, Azure, GitHub, AI-platformen, Cloudflare & Atlassian",
      statusRefresh: "Controleer",
      openTenantHealth: "M365 Tenant Health",
      statusAllOperational: "Alles operationeel",
      statusDegradedCount: function (n) { return n === 1 ? "1 dienst met melding" : n + " diensten met melding"; },
      statusOutageCount: function (n) { return n === 1 ? "1 actieve storing" : n + " actieve storingen"; },
      statusLabelOperational: "Operationeel",
      statusLabelDegraded: "Verstoord",
      statusLabelOutage: "Storing",
      statusLabelMaintenance: "Onderhoud",
      statusLabelUnknown: "Controleer",
      statusDefaultOk: "Alle systemen operationeel",
      statusCheckPage: "Open officiële statuspagina",
      statusDetailsLink: "Details →",
      statusCheckedAt: "Gecontroleerd",
      toastStatusRefreshed: "Servicestatus bijgewerkt",
      newsHeading: "Laatste Microsoft 365 & Azure Nieuws",
      newsLive: "Actueel",
      newsLiveFeed: "Live RSS",
      newsSnapshot: "Snapshot",
      newsSubtitle: "Officiële Microsoft 365 updates, roadmap-wijzigingen, Azure releases en IT Pro artikelen",
      newsRefresh: "Vernieuwen",
      openMessageCenter: "Message Center",
      newsAllSources: "Alle bronnen",
      newsShowMore: "Meer artikelen tonen",
      newsShowLess: "Minder tonen",
      newsUpdatedAt: "Bijgewerkt",
      newsEmpty: "Geen nieuwsberichten gevonden voor deze bron.",
      newsLoading: "Nieuws laden...",
      shortcutSearch: "zoeken",
      shortcutReset: "wissen",
      modalAddTitle: "Link toevoegen",
      modalEditTitle: "Link bewerken",
      fieldTitle: "Naam",
      fieldUrl: "URL",
      fieldCategory: "Categorie",
      fieldCustomCategory: "Nieuwe categorie",
      fieldBadge: "Label / Context (optioneel)",
      fieldDescNl: "Omschrijving (NL)",
      fieldDescEn: "Omschrijving (EN)",
      fieldPinned: "Vastpinnen als favoriet",
      delete: "Verwijderen",
      cancel: "Annuleren",
      save: "Opslaan",
      close: "Sluiten",
      manageModalTitle: "Links beheren & synchroniseren",
      manageIntro: "Links die je hier toevoegt worden direct opgeslagen in je browser. Wil je ze voor elk apparaat live zetten op wesfun.nl? Download of kopieer hieronder het bijgewerkte data.js bestand en vervang site/data.js in GitHub.",
      manageSyncTitle: "Publiceren naar GitHub / Vimexx",
      copyDataJs: "Kopieer data.js",
      downloadDataJs: "Download data.js",
      manageBackupTitle: "Browser back-up (JSON)",
      exportJson: "Exporteer JSON",
      importJson: "Importeer JSON",
      manageResetTitle: "Standaard links herstellen",
      manageResetNote: "Verwijdert lokale browserwijzigingen en laadt de links opnieuw vanuit site/data.js.",
      resetDefaults: "Herstel standaard",
      cliModalTitle: "M365, Azure & GitHub CLI Snelcommando's",
      cliIntro: "Klik op een commando om het direct naar je klembord te kopiëren.",
      cliCopyLabel: "Kopieer",
      summary: function (shown, total) {
        return shown === total
          ? total + " gecureerde portals, AI-tools en hulpmiddelen voor Microsoft 365, Azure & GitHub"
          : shown + " van " + total + " links zichtbaar";
      },
      pinAction: "Vastpinnen",
      unpinAction: "Losmaken",
      editAction: "Bewerken",
      toastAdded: "Link toegevoegd",
      toastUpdated: "Link bijgewerkt",
      toastDeleted: "Link verwijderd",
      toastCopied: "data.js gekopieerd naar klembord",
      toastCmdCopied: "Commando gekopieerd",
      toastDownloaded: "data.js gedownload",
      toastExported: "JSON back-up gedownload",
      toastImported: "Links geïmporteerd",
      toastImportError: "Ongeldig JSON-bestand",
      toastReset: "Standaard links hersteld",
      toastInvalidUrl: "Vul een geldige http(s) URL in",
      toastNewsRefreshed: "Nieuwsoverzicht bijgewerkt",
      confirmReset: "Weet je zeker dat je alle lokale wijzigingen wilt wissen en terug wilt naar site/data.js?",
      confirmDelete: "Deze link verwijderen?",
      themeToggleLabel: "Wissel licht/donker thema",
      justNow: "zojuist",
      minutesAgo: function (n) { return n + " min geleden"; },
      hoursAgo: function (n) { return n + " uur geleden"; },
      daysAgo: function (n) { return n === 1 ? "gisteren" : n + " dagen geleden"; }
    },
    en: {
      pageTitle: "wesfun.nl — M365, Azure, GitHub & AI Hub",
      skipToContent: "Skip to content",
      navHub: "Hub",
      navStatus: "Status",
      navNews: "M365 News",
      cliCheatsheet: "CLI & Scripts",
      addLink: "Add link",
      linksHeading: "Cloud, M365 & AI Hub",
      manageLinks: "Manage & Sync",
      quickLaunchLabel: "Daily stack",
      viewCards: "Cards",
      viewCompact: "Compact",
      searchPlaceholder: "Search by tool, portal, AI, tag, or domain...",
      allCategory: "All",
      pinnedCategory: "Pinned",
      newCategoryOption: "+ New category...",
      localChangesBanner: "You have local changes saved in this browser. Use \"Manage & Sync\" to publish them permanently via GitHub.",
      syncNow: "Export",
      noResultsTitle: "No links found",
      noResultsDesc: "Adjust your search query or category filter, or add a new link.",
      clearFilters: "Clear filters",
      statusHeading: "Outage & Service Status",
      statusSubtitle: "Real-time health overview for Microsoft 365, Azure, GitHub, AI platforms, Cloudflare & Atlassian",
      statusRefresh: "Check now",
      openTenantHealth: "M365 Tenant Health",
      statusAllOperational: "All operational",
      statusDegradedCount: function (n) { return n === 1 ? "1 service degraded" : n + " services degraded"; },
      statusOutageCount: function (n) { return n === 1 ? "1 active outage" : n + " active outages"; },
      statusLabelOperational: "Operational",
      statusLabelDegraded: "Degraded",
      statusLabelOutage: "Outage",
      statusLabelMaintenance: "Maintenance",
      statusLabelUnknown: "Check page",
      statusDefaultOk: "All systems operational",
      statusCheckPage: "Open official status page",
      statusDetailsLink: "Details →",
      statusCheckedAt: "Checked",
      toastStatusRefreshed: "Service status refreshed",
      newsHeading: "Latest Microsoft 365 & Azure News",
      newsLive: "Latest",
      newsLiveFeed: "Live RSS",
      newsSnapshot: "Snapshot",
      newsSubtitle: "Official Microsoft 365 announcements, roadmap updates, Azure releases, and IT Pro articles",
      newsRefresh: "Refresh",
      openMessageCenter: "Message Center",
      newsAllSources: "All sources",
      newsShowMore: "Show more articles",
      newsShowLess: "Show less",
      newsUpdatedAt: "Updated",
      newsEmpty: "No news articles found for this source.",
      newsLoading: "Loading news...",
      shortcutSearch: "search",
      shortcutReset: "clear",
      modalAddTitle: "Add link",
      modalEditTitle: "Edit link",
      fieldTitle: "Name",
      fieldUrl: "URL",
      fieldCategory: "Category",
      fieldCustomCategory: "New category",
      fieldBadge: "Badge / Context (optional)",
      fieldDescNl: "Description (NL)",
      fieldDescEn: "Description (EN)",
      fieldPinned: "Pin as favorite",
      delete: "Delete",
      cancel: "Cancel",
      save: "Save",
      close: "Close",
      manageModalTitle: "Manage & sync links",
      manageIntro: "Links you add here are stored immediately in your browser. Want them live on every device at wesfun.nl? Copy or download the updated data.js file below and replace site/data.js on GitHub.",
      manageSyncTitle: "Publish to GitHub / Vimexx",
      copyDataJs: "Copy data.js",
      downloadDataJs: "Download data.js",
      manageBackupTitle: "Browser backup (JSON)",
      exportJson: "Export JSON",
      importJson: "Import JSON",
      manageResetTitle: "Restore default links",
      manageResetNote: "Clears local browser edits and reloads the links from site/data.js.",
      resetDefaults: "Reset to defaults",
      cliModalTitle: "M365, Azure & GitHub CLI Quick Commands",
      cliIntro: "Click any command to copy it straight to your clipboard.",
      cliCopyLabel: "Copy",
      summary: function (shown, total) {
        return shown === total
          ? total + " curated portals, AI tools, and utilities for Microsoft 365, Azure & GitHub"
          : shown + " of " + total + " links shown";
      },
      pinAction: "Pin",
      unpinAction: "Unpin",
      editAction: "Edit",
      toastAdded: "Link added",
      toastUpdated: "Link updated",
      toastDeleted: "Link deleted",
      toastCopied: "data.js copied to clipboard",
      toastCmdCopied: "Command copied",
      toastDownloaded: "data.js downloaded",
      toastExported: "JSON backup downloaded",
      toastImported: "Links imported",
      toastImportError: "Invalid JSON file",
      toastReset: "Default links restored",
      toastInvalidUrl: "Please enter a valid http(s) URL",
      toastNewsRefreshed: "News feed refreshed",
      confirmReset: "Are you sure you want to clear local browser edits and restore site/data.js?",
      confirmDelete: "Delete this link?",
      themeToggleLabel: "Toggle light/dark theme",
      justNow: "just now",
      minutesAgo: function (n) { return n + "m ago"; },
      hoursAgo: function (n) { return n + "h ago"; },
      daysAgo: function (n) { return n === 1 ? "yesterday" : n + "d ago"; }
    }
  };

  const baseConfig = window.WESFUN_SITE || { categories: [], links: [], quickLaunchIds: [], cliCommands: [] };
  const initialStatus = window.WESFUN_STATUS || { generatedAt: null, mode: "snapshot", overall: "operational", services: [] };
  const initialNews = window.WESFUN_NEWS || { generatedAt: null, mode: "snapshot", items: [] };

  const state = {
    lang: detectInitialLang(),
    theme: document.documentElement.getAttribute("data-theme") || "light",
    viewMode: detectInitialViewMode(),
    activeCategory: "all",
    searchQuery: "",
    categories: clone(baseConfig.categories || []),
    links: clone(baseConfig.links || []),
    hasLocalChanges: false,
    statusServices: Array.isArray(initialStatus.services) ? initialStatus.services : [],
    statusUpdatedAt: initialStatus.generatedAt || null,
    statusOverall: initialStatus.overall || "operational",
    newsItems: Array.isArray(initialNews.items) ? initialNews.items : [],
    newsUpdatedAt: initialNews.generatedAt || null,
    newsMode: initialNews.mode || "snapshot",
    newsSourceFilter: "all",
    newsExpanded: false
  };

  const REFRESH_INTERVALS = {
    statusMs: 3 * 60 * 1000, // 3 minuten
    newsMs: 15 * 60 * 1000   // 15 minuten
  };

  let toastTimer = null;
  let lastStatusFetchMs = 0;
  let lastNewsFetchMs = 0;

  // --- Utilities ---
  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function detectInitialLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.lang);
      if (saved === "nl" || saved === "en") return saved;
    } catch (e) {}
    const browserLang = (navigator.language || "nl").toLowerCase();
    return browserLang.startsWith("en") ? "en" : "nl";
  }

  function detectInitialViewMode() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.viewMode);
      if (saved === "compact" || saved === "cards") return saved;
    } catch (e) {}
    return "cards";
  }

  function t(key) {
    const dict = I18N[state.lang] || I18N.nl;
    return dict[key] !== undefined ? dict[key] : key;
  }

  function localized(value) {
    if (!value) return "";
    if (typeof value === "string") return value;
    return value[state.lang] || value.nl || value.en || "";
  }

  function normalizeUrl(raw) {
    const trimmed = (raw || "").trim();
    if (!trimmed) return null;
    const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : "https://" + trimmed;
    try {
      const parsed = new URL(candidate);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
      return parsed.href;
    } catch (e) {
      return null;
    }
  }

  function getDomain(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch (e) {
      return url;
    }
  }

  function slugify(str) {
    return (str || "")
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || ("cat-" + Date.now());
  }

  function formatRelativeTime(isoDate) {
    if (!isoDate) return "";
    const parsed = new Date(isoDate);
    if (Number.isNaN(parsed.getTime())) return "";
    const diffMs = Date.now() - parsed.getTime();
    const mins = Math.floor(diffMs / 60000);
    if (mins < 2) return t("justNow");
    if (mins < 60) return I18N[state.lang].minutesAgo(mins);
    const hours = Math.floor(mins / 60);
    if (hours < 24) return I18N[state.lang].hoursAgo(hours);
    const days = Math.floor(hours / 24);
    if (days <= 14) return I18N[state.lang].daysAgo(days);
    const locale = state.lang === "en" ? "en-GB" : "nl-NL";
    return new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric" }).format(parsed);
  }

  function loadLocalState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.customState);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.links) && Array.isArray(parsed.categories)) {
        state.links = parsed.links;
        state.categories = parsed.categories;
        state.hasLocalChanges = true;
      }
    } catch (e) {}
  }

  function saveLocalState() {
    try {
      localStorage.setItem(
        STORAGE_KEYS.customState,
        JSON.stringify({
          categories: state.categories,
          links: state.links
        })
      );
      state.hasLocalChanges = true;
    } catch (e) {}
  }

  function clearLocalState() {
    try {
      localStorage.removeItem(STORAGE_KEYS.customState);
    } catch (e) {}
    state.categories = clone(baseConfig.categories || []);
    state.links = clone(baseConfig.links || []);
    state.hasLocalChanges = false;
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.hidden = true;
    }, 2600);
  }

  function copyToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(successMsg);
      });
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast(successMsg);
      } catch (e) {}
      ta.remove();
    }
  }

  // --- Theme & Language ---
  function setTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    const meta = document.getElementById("meta-theme-color");
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0b0c0e" : "#fafafa");
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch (e) {}
  }

  function setLang(lang) {
    if (lang !== "nl" && lang !== "en") return;
    state.lang = lang;
    document.documentElement.setAttribute("lang", lang);
    try {
      localStorage.setItem(STORAGE_KEYS.lang, lang);
    } catch (e) {}
    renderAll();
  }

  function setViewMode(mode) {
    if (mode !== "cards" && mode !== "compact") return;
    state.viewMode = mode;
    document.documentElement.setAttribute("data-view", mode);
    try {
      localStorage.setItem(STORAGE_KEYS.viewMode, mode);
    } catch (e) {}
    document.querySelectorAll(".view-btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-view-mode") === mode));
    });
  }

  // --- Clock ---
  function updateClock() {
    const el = document.getElementById("local-clock");
    if (!el) return;
    const now = new Date();
    const locale = state.lang === "en" ? "en-GB" : "nl-NL";
    try {
      const formatted = new Intl.DateTimeFormat(locale, {
        timeZone: "Europe/Amsterdam",
        weekday: "short",
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit"
      }).format(now);
      el.textContent = formatted;
      el.setAttribute("datetime", now.toISOString());
    } catch (e) {
      el.textContent = now.toLocaleTimeString();
    }
  }

  // --- Rendering ---
  function renderStaticI18n() {
    document.title = t("pageTitle");

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (typeof val === "string") el.textContent = val;
    });

    const searchInput = document.getElementById("search-input");
    if (searchInput) searchInput.setAttribute("placeholder", t("searchPlaceholder"));

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.setAttribute("aria-label", t("themeToggleLabel"));
      themeBtn.setAttribute("title", t("themeToggleLabel"));
    }

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === state.lang));
    });

    document.documentElement.setAttribute("data-view", state.viewMode);
    document.querySelectorAll(".view-btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-view-mode") === state.viewMode));
    });
  }

  function getCategoryLabel(catId) {
    const found = state.categories.find(function (c) { return c.id === catId; });
    return found ? localized(found.label) : catId;
  }

  function renderQuickLaunch() {
    const container = document.getElementById("quick-launch-items");
    if (!container) return;
    container.textContent = "";

    const quickIds = Array.isArray(baseConfig.quickLaunchIds) ? baseConfig.quickLaunchIds : [];
    const items = quickIds
      .map(function (id) { return state.links.find(function (l) { return l.id === id; }); })
      .filter(Boolean);

    const list = items.length > 0 ? items : state.links.filter(function (l) { return l.pinned; }).slice(0, 8);

    list.forEach(function (link) {
      const a = document.createElement("a");
      a.className = "quick-chip";
      a.href = link.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";

      const domain = getDomain(link.url);
      const img = document.createElement("img");
      img.src = "https://www.google.com/s2/favicons?domain=" + encodeURIComponent(domain) + "&sz=32";
      img.alt = "";
      img.loading = "lazy";
      img.addEventListener("error", function () { img.style.display = "none"; });
      a.appendChild(img);

      const label = document.createElement("span");
      label.textContent = link.title;
      a.appendChild(label);

      if (link.badge && (link.badgeType === "work" || link.badgeType === "personal")) {
        const tag = document.createElement("span");
        tag.className = "quick-chip-tag";
        tag.textContent = link.badge;
        a.appendChild(tag);
      }

      container.appendChild(a);
    });
  }

  function renderCategoryFilters() {
    const container = document.getElementById("category-filters");
    if (!container) return;
    container.textContent = "";

    const pinnedCount = state.links.filter(function (l) { return l.pinned; }).length;
    const pills = [
      { id: "all", label: t("allCategory"), count: state.links.length },
      { id: "pinned", label: t("pinnedCategory"), count: pinnedCount }
    ];

    state.categories.forEach(function (cat) {
      const count = state.links.filter(function (l) { return l.category === cat.id; }).length;
      if (count > 0) {
        pills.push({ id: cat.id, label: localized(cat.label), count: count });
      }
    });

    if (!pills.some(function (p) { return p.id === state.activeCategory; })) {
      state.activeCategory = "all";
    }

    pills.forEach(function (pill) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-pill";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(state.activeCategory === pill.id));

      const labelSpan = document.createElement("span");
      labelSpan.textContent = pill.label;
      btn.appendChild(labelSpan);

      const countSpan = document.createElement("span");
      countSpan.className = "pill-count";
      countSpan.textContent = String(pill.count);
      btn.appendChild(countSpan);

      btn.addEventListener("click", function () {
        state.activeCategory = pill.id;
        renderCategoryFilters();
        renderLinks();
      });

      container.appendChild(btn);
    });
  }

  function getFilteredLinks() {
    const q = state.searchQuery.trim().toLowerCase();

    return state.links
      .filter(function (link) {
        if (state.activeCategory === "pinned" && !link.pinned) return false;
        if (state.activeCategory !== "all" && state.activeCategory !== "pinned" && link.category !== state.activeCategory) {
          return false;
        }
        if (!q) return true;
        const haystack = [
          link.title,
          getDomain(link.url),
          localized(link.desc),
          getCategoryLabel(link.category),
          link.badge || "",
          Array.isArray(link.tags) ? link.tags.join(" ") : ""
        ].join(" ").toLowerCase();
        return haystack.includes(q);
      })
      .sort(function (a, b) {
        if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
        return 0;
      });
  }

  function createSvg(pathD, filled) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", "15");
    svg.setAttribute("height", "15");
    svg.setAttribute("fill", filled ? "currentColor" : "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.9");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", pathD);
    svg.appendChild(p);
    return svg;
  }

  function buildLinkCard(link) {
    const card = document.createElement("article");
    card.className = "link-card";

    const domain = getDomain(link.url);

    const top = document.createElement("div");
    top.className = "link-card-top";

    const identity = document.createElement("div");
    identity.className = "link-identity";

    const faviconWrap = document.createElement("div");
    faviconWrap.className = "link-favicon-wrap";
    faviconWrap.setAttribute("aria-hidden", "true");

    const img = document.createElement("img");
    img.className = "link-favicon";
    img.src = "https://www.google.com/s2/favicons?domain=" + encodeURIComponent(domain) + "&sz=64";
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    img.addEventListener("error", function () {
      faviconWrap.textContent = (link.title || domain).charAt(0).toUpperCase();
    });
    faviconWrap.appendChild(img);

    const headingWrap = document.createElement("div");
    headingWrap.className = "link-heading-wrap";

    const anchor = document.createElement("a");
    anchor.className = "link-title-anchor";
    anchor.href = link.url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    const descText = localized(link.desc);
    if (descText) anchor.title = descText;

    const titleText = document.createElement("span");
    titleText.className = "link-title-text";
    titleText.textContent = link.title;
    anchor.appendChild(titleText);

    const arrowSvg = createSvg("M7 17 17 7M7 7h10v10", false);
    arrowSvg.classList.add("link-arrow");
    arrowSvg.setAttribute("width", "13");
    arrowSvg.setAttribute("height", "13");
    anchor.appendChild(arrowSvg);

    const domainSpan = document.createElement("span");
    domainSpan.className = "link-domain";
    domainSpan.textContent = domain;

    headingWrap.appendChild(anchor);
    headingWrap.appendChild(domainSpan);

    identity.appendChild(faviconWrap);
    identity.appendChild(headingWrap);

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const pinBtn = document.createElement("button");
    pinBtn.type = "button";
    pinBtn.className = "card-icon-btn" + (link.pinned ? " is-pinned" : "");
    pinBtn.setAttribute("aria-label", link.pinned ? t("unpinAction") : t("pinAction"));
    pinBtn.setAttribute("title", link.pinned ? t("unpinAction") : t("pinAction"));
    pinBtn.appendChild(
      createSvg(
        "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
        Boolean(link.pinned)
      )
    );
    pinBtn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      togglePin(link.id);
    });

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "card-icon-btn";
    editBtn.setAttribute("aria-label", t("editAction"));
    editBtn.setAttribute("title", t("editAction"));
    editBtn.appendChild(
      createSvg("M12 20h9M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z", false)
    );
    editBtn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      openLinkModal(link);
    });

    actions.appendChild(pinBtn);
    actions.appendChild(editBtn);

    top.appendChild(identity);
    top.appendChild(actions);

    const desc = document.createElement("p");
    desc.className = "link-desc";
    desc.textContent = localized(link.desc) || domain;

    const footer = document.createElement("div");
    footer.className = "link-card-footer";

    const badge = document.createElement("span");
    badge.className = "category-badge";
    badge.textContent = getCategoryLabel(link.category);
    footer.appendChild(badge);

    if (link.badge) {
      const ctxBadge = document.createElement("span");
      ctxBadge.className = "context-badge" + (link.badgeType ? " is-" + link.badgeType : "");
      ctxBadge.textContent = link.badge;
      footer.appendChild(ctxBadge);
    }

    card.appendChild(top);
    card.appendChild(desc);
    card.appendChild(footer);

    return card;
  }

  function renderLinks() {
    const grid = document.getElementById("links-grid");
    const emptyState = document.getElementById("empty-state");
    const summaryEl = document.getElementById("links-summary");
    const banner = document.getElementById("local-banner");

    const filtered = getFilteredLinks();

    if (summaryEl) {
      summaryEl.textContent = I18N[state.lang].summary(filtered.length, state.links.length);
    }

    if (banner) {
      banner.hidden = !state.hasLocalChanges;
    }

    if (!grid) return;
    grid.textContent = "";

    if (filtered.length === 0) {
      if (emptyState) emptyState.hidden = false;
      return;
    }

    if (emptyState) emptyState.hidden = true;
    const frag = document.createDocumentFragment();
    filtered.forEach(function (link) {
      frag.appendChild(buildLinkCard(link));
    });
    grid.appendChild(frag);
  }

  // --- Cloud & Service Outage Status ---
  function getStatusBadgeLabel(status) {
    switch (status) {
      case "operational": return t("statusLabelOperational");
      case "degraded": return t("statusLabelDegraded");
      case "outage": return t("statusLabelOutage");
      case "maintenance": return t("statusLabelMaintenance");
      default: return t("statusLabelUnknown");
    }
  }

  function renderStatus() {
    const grid = document.getElementById("status-grid");
    const incidentsBox = document.getElementById("status-incidents");
    const overallPill = document.getElementById("status-overall-pill");
    const headerDot = document.getElementById("header-status-dot");
    const metaEl = document.getElementById("status-meta");
    if (!grid) return;

    const services = state.statusServices || [];
    const outageCount = services.filter(function (s) { return s.status === "outage"; }).length;
    const degradedCount = services.filter(function (s) { return s.status === "degraded" || s.status === "maintenance"; }).length;

    let overallClass = "is-operational";
    let overallText = t("statusAllOperational");
    if (outageCount > 0) {
      overallClass = "is-outage";
      overallText = I18N[state.lang].statusOutageCount(outageCount);
    } else if (degradedCount > 0) {
      overallClass = "is-degraded";
      overallText = I18N[state.lang].statusDegradedCount(degradedCount);
    }

    if (overallPill) {
      overallPill.className = "status-overall-pill " + overallClass;
      overallPill.textContent = overallText;
    }

    if (headerDot) {
      headerDot.className = "status-dot " + overallClass;
    }

    if (metaEl) {
      const rel = formatRelativeTime(state.statusUpdatedAt);
      metaEl.textContent = rel
        ? t("statusSubtitle") + " · " + t("statusCheckedAt") + ": " + rel
        : t("statusSubtitle");
    }

    // Active incidents banner
    const activeIncidents = [];
    services.forEach(function (svc) {
      if (Array.isArray(svc.incidents) && svc.incidents.length > 0) {
        svc.incidents.forEach(function (inc) {
          activeIncidents.push({ service: svc.name, severity: svc.status, incident: inc });
        });
      }
    });

    if (incidentsBox) {
      incidentsBox.textContent = "";
      if (activeIncidents.length > 0) {
        incidentsBox.hidden = false;
        incidentsBox.className = "incidents-box" + (outageCount === 0 ? " is-warning" : "");
        activeIncidents.slice(0, 6).forEach(function (entry) {
          const row = document.createElement("div");
          row.className = "incident-row";

          const main = document.createElement("div");
          main.className = "incident-main";

          const dot = document.createElement("span");
          dot.className = "status-dot is-" + (entry.severity || "degraded");
          dot.setAttribute("aria-hidden", "true");

          const svcSpan = document.createElement("span");
          svcSpan.className = "incident-service";
          svcSpan.textContent = entry.service + ":";

          const titleSpan = document.createElement("span");
          titleSpan.className = "incident-title";
          titleSpan.textContent = entry.incident.title;

          main.appendChild(dot);
          main.appendChild(svcSpan);
          main.appendChild(titleSpan);

          const link = document.createElement("a");
          link.className = "incident-link";
          link.href = entry.incident.url || "#";
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.textContent = t("statusDetailsLink");

          row.appendChild(main);
          row.appendChild(link);
          incidentsBox.appendChild(row);
        });
      } else {
        incidentsBox.hidden = true;
      }
    }

    // Status cards
    grid.textContent = "";
    const frag = document.createDocumentFragment();
    services.forEach(function (svc) {
      const card = document.createElement("a");
      card.className = "status-card is-" + (svc.status || "unknown");
      card.href = svc.url;
      card.target = "_blank";
      card.rel = "noopener noreferrer";

      const top = document.createElement("div");
      top.className = "status-card-top";

      const nameWrap = document.createElement("div");
      nameWrap.className = "status-card-name-wrap";

      const dot = document.createElement("span");
      dot.className = "status-dot is-" + (svc.status || "unknown");
      dot.setAttribute("aria-hidden", "true");

      const name = document.createElement("span");
      name.className = "status-card-name";
      name.textContent = svc.name;

      nameWrap.appendChild(dot);
      nameWrap.appendChild(name);

      const badge = document.createElement("span");
      badge.className = "status-badge is-" + (svc.status || "unknown");
      badge.textContent = getStatusBadgeLabel(svc.status);

      top.appendChild(nameWrap);
      top.appendChild(badge);

      const detail = document.createElement("p");
      detail.className = "status-card-detail";
      detail.textContent = svc.detail || (svc.status === "operational" ? t("statusDefaultOk") : t("statusCheckPage"));

      const meta = document.createElement("div");
      meta.className = "status-card-meta";

      const cat = document.createElement("span");
      cat.textContent = svc.category || "";

      const dom = document.createElement("span");
      dom.textContent = getDomain(svc.url);

      meta.appendChild(cat);
      meta.appendChild(dom);

      card.appendChild(top);
      card.appendChild(detail);
      card.appendChild(meta);
      frag.appendChild(card);
    });
    grid.appendChild(frag);
  }

  function fetchLiveStatus(manual) {
    lastStatusFetchMs = Date.now();
    if (window.location.protocol === "file:") {
      if (manual) showToast(t("toastStatusRefreshed"));
      return;
    }

    const refreshBtn = document.getElementById("refresh-status-btn");
    if (refreshBtn) refreshBtn.classList.add("is-spinning");

    const endpoints = [
      "api/status.php" + (manual ? "?refresh=1" : ""),
      "status.json?t=" + Date.now()
    ];

    function tryEndpoint(index) {
      if (index >= endpoints.length) {
        if (refreshBtn) refreshBtn.classList.remove("is-spinning");
        return;
      }
      fetch(endpoints[index], { headers: { Accept: "application/json" } })
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          return res.json();
        })
        .then(function (payload) {
          if (!payload || !Array.isArray(payload.services) || payload.services.length === 0) {
            throw new Error("Empty status payload");
          }
          state.statusServices = payload.services;
          state.statusUpdatedAt = payload.generatedAt || new Date().toISOString();
          state.statusOverall = payload.overall || "operational";
          renderStatus();
          if (manual) showToast(t("toastStatusRefreshed"));
          if (refreshBtn) refreshBtn.classList.remove("is-spinning");
        })
        .catch(function () {
          tryEndpoint(index + 1);
        });
    }

    tryEndpoint(0);
  }

  // --- M365 & Azure News Feed ---
  function renderNewsFilters() {
    const container = document.getElementById("news-filters");
    if (!container) return;
    container.textContent = "";

    const sourceCounts = new Map();
    state.newsItems.forEach(function (item) {
      const src = item.source || "Microsoft 365";
      sourceCounts.set(src, (sourceCounts.get(src) || 0) + 1);
    });

    const pills = [{ id: "all", label: t("newsAllSources"), count: state.newsItems.length }];
    sourceCounts.forEach(function (count, src) {
      pills.push({ id: src, label: src, count: count });
    });

    if (!pills.some(function (p) { return p.id === state.newsSourceFilter; })) {
      state.newsSourceFilter = "all";
    }

    pills.forEach(function (pill) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-pill";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(state.newsSourceFilter === pill.id));

      const labelSpan = document.createElement("span");
      labelSpan.textContent = pill.label;
      btn.appendChild(labelSpan);

      const countSpan = document.createElement("span");
      countSpan.className = "pill-count";
      countSpan.textContent = String(pill.count);
      btn.appendChild(countSpan);

      btn.addEventListener("click", function () {
        state.newsSourceFilter = pill.id;
        state.newsExpanded = false;
        renderNewsFilters();
        renderNews();
      });

      container.appendChild(btn);
    });
  }

  function renderNews() {
    const grid = document.getElementById("news-grid");
    const metaEl = document.getElementById("news-meta");
    const statusPill = document.getElementById("news-status-pill");
    const toggleBtn = document.getElementById("news-toggle-more-btn");
    if (!grid) return;

    if (statusPill) {
      statusPill.textContent = state.newsMode === "live" ? t("newsLiveFeed") : t("newsLive");
    }

    if (metaEl) {
      const rel = formatRelativeTime(state.newsUpdatedAt);
      metaEl.textContent = rel
        ? t("newsSubtitle") + " · " + t("newsUpdatedAt") + ": " + rel
        : t("newsSubtitle");
    }

    let filtered = state.newsItems.filter(function (item) {
      return state.newsSourceFilter === "all" || item.source === state.newsSourceFilter;
    });

    if (state.newsSourceFilter === "all") {
      const bySource = new Map();
      filtered.forEach(function (item) {
        const key = item.source || "Microsoft 365";
        if (!bySource.has(key)) bySource.set(key, []);
        bySource.get(key).push(item);
      });
      const buckets = Array.from(bySource.values());
      const interleaved = [];
      let round = 0;
      while (interleaved.length < filtered.length) {
        let added = false;
        for (let i = 0; i < buckets.length; i += 1) {
          if (buckets[i][round]) {
            interleaved.push(buckets[i][round]);
            added = true;
          }
        }
        if (!added) break;
        round += 1;
      }
      filtered = interleaved;
    }

    grid.textContent = "";

    if (filtered.length === 0) {
      const empty = document.createElement("p");
      empty.className = "section-subtitle";
      empty.textContent = t("newsEmpty");
      grid.appendChild(empty);
      if (toggleBtn) toggleBtn.hidden = true;
      return;
    }

    const visibleCount = state.newsExpanded ? Math.min(filtered.length, 18) : Math.min(filtered.length, 6);
    const slice = filtered.slice(0, visibleCount);

    const frag = document.createDocumentFragment();
    slice.forEach(function (item) {
      const card = document.createElement("article");
      card.className = "news-card";

      const meta = document.createElement("div");
      meta.className = "news-card-meta";

      const srcTag = document.createElement("span");
      srcTag.className = "news-source-tag";
      srcTag.textContent = item.source || "Microsoft 365";
      meta.appendChild(srcTag);

      const dateEl = document.createElement("time");
      dateEl.className = "news-date";
      dateEl.textContent = formatRelativeTime(item.publishedAt);
      if (item.publishedAt) dateEl.setAttribute("datetime", item.publishedAt);
      meta.appendChild(dateEl);

      const h3 = document.createElement("h3");
      h3.className = "news-card-title";
      const a = document.createElement("a");
      a.className = "news-card-link";
      a.href = item.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = item.title;
      h3.appendChild(a);

      card.appendChild(meta);
      card.appendChild(h3);

      if (item.summary) {
        const p = document.createElement("p");
        p.className = "news-card-summary";
        p.textContent = item.summary;
        card.appendChild(p);
      }

      frag.appendChild(card);
    });

    grid.appendChild(frag);

    if (toggleBtn) {
      if (filtered.length > 6) {
        toggleBtn.hidden = false;
        toggleBtn.textContent = state.newsExpanded ? t("newsShowLess") : t("newsShowMore");
      } else {
        toggleBtn.hidden = true;
      }
    }
  }

  function fetchLiveNews(manual) {
    lastNewsFetchMs = Date.now();
    if (window.location.protocol === "file:") {
      if (manual) showToast(t("toastNewsRefreshed"));
      return;
    }

    const refreshBtn = document.getElementById("refresh-news-btn");
    if (refreshBtn) refreshBtn.classList.add("is-spinning");

    const endpoints = [
      { url: "api/news.php" + (manual ? "?refresh=1" : ""), mode: "live" },
      { url: "news.json?t=" + Date.now(), mode: "snapshot" }
    ];

    function tryEndpoint(index) {
      if (index >= endpoints.length) {
        if (refreshBtn) refreshBtn.classList.remove("is-spinning");
        return;
      }
      const target = endpoints[index];
      fetch(target.url, { headers: { Accept: "application/json" } })
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          return res.json();
        })
        .then(function (payload) {
          if (!payload || !Array.isArray(payload.items) || payload.items.length === 0) {
            throw new Error("Empty news payload");
          }
          state.newsItems = payload.items;
          state.newsUpdatedAt = payload.generatedAt || new Date().toISOString();
          state.newsMode = payload.mode || target.mode;
          renderNewsFilters();
          renderNews();
          if (manual) showToast(t("toastNewsRefreshed"));
          if (refreshBtn) refreshBtn.classList.remove("is-spinning");
        })
        .catch(function () {
          tryEndpoint(index + 1);
        });
    }

    tryEndpoint(0);
  }

  // --- CLI Cheatsheet ---
  function renderCliList() {
    const container = document.getElementById("cli-list");
    if (!container) return;
    container.textContent = "";

    const cmds = Array.isArray(baseConfig.cliCommands) ? baseConfig.cliCommands : [];
    cmds.forEach(function (entry) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cli-item";

      const head = document.createElement("div");
      head.className = "cli-item-head";

      const title = document.createElement("span");
      title.className = "cli-item-title";
      title.textContent = localized(entry.title);

      const copyHint = document.createElement("span");
      copyHint.className = "cli-item-copy";
      copyHint.textContent = t("cliCopyLabel");

      head.appendChild(title);
      head.appendChild(copyHint);

      const code = document.createElement("code");
      code.className = "cli-item-code";
      code.textContent = entry.cmd;

      btn.appendChild(head);
      btn.appendChild(code);

      btn.addEventListener("click", function () {
        copyToClipboard(entry.cmd, t("toastCmdCopied"));
      });

      container.appendChild(btn);
    });
  }

  function renderAll() {
    renderStaticI18n();
    renderQuickLaunch();
    renderCategoryFilters();
    renderLinks();
    renderStatus();
    renderNewsFilters();
    renderNews();
    renderCliList();
    updateClock();
  }

  // --- Link CRUD ---
  function togglePin(id) {
    const target = state.links.find(function (l) { return l.id === id; });
    if (!target) return;
    target.pinned = !target.pinned;
    saveLocalState();
    renderQuickLaunch();
    renderCategoryFilters();
    renderLinks();
  }

  function populateCategorySelect(selectedId) {
    const select = document.getElementById("link-category");
    if (!select) return;
    select.textContent = "";

    state.categories.forEach(function (cat) {
      const opt = document.createElement("option");
      opt.value = cat.id;
      opt.textContent = localized(cat.label);
      select.appendChild(opt);
    });

    const newOpt = document.createElement("option");
    newOpt.value = "__new__";
    newOpt.textContent = t("newCategoryOption");
    select.appendChild(newOpt);

    if (selectedId && state.categories.some(function (c) { return c.id === selectedId; })) {
      select.value = selectedId;
    } else if (state.categories[0]) {
      select.value = state.categories[0].id;
    }
    toggleCustomCategoryField();
  }

  function toggleCustomCategoryField() {
    const select = document.getElementById("link-category");
    const field = document.getElementById("custom-category-field");
    const input = document.getElementById("link-custom-category");
    if (!select || !field || !input) return;
    const isNew = select.value === "__new__";
    field.hidden = !isNew;
    input.required = isNew;
    if (!isNew) input.value = "";
  }

  function openLinkModal(linkToEdit) {
    const modal = document.getElementById("link-modal");
    const titleEl = document.getElementById("link-modal-title");
    const idInput = document.getElementById("link-id");
    const nameInput = document.getElementById("link-title");
    const urlInput = document.getElementById("link-url");
    const badgeInput = document.getElementById("link-badge");
    const descNlInput = document.getElementById("link-desc-nl");
    const descEnInput = document.getElementById("link-desc-en");
    const pinnedInput = document.getElementById("link-pinned");
    const deleteBtn = document.getElementById("delete-link-btn");

    if (!modal) return;

    if (linkToEdit) {
      titleEl.textContent = t("modalEditTitle");
      idInput.value = linkToEdit.id;
      nameInput.value = linkToEdit.title || "";
      urlInput.value = linkToEdit.url || "";
      badgeInput.value = linkToEdit.badge || "";
      descNlInput.value = (linkToEdit.desc && linkToEdit.desc.nl) || (typeof linkToEdit.desc === "string" ? linkToEdit.desc : "");
      descEnInput.value = (linkToEdit.desc && linkToEdit.desc.en) || "";
      pinnedInput.checked = Boolean(linkToEdit.pinned);
      populateCategorySelect(linkToEdit.category);
      deleteBtn.hidden = false;
    } else {
      titleEl.textContent = t("modalAddTitle");
      idInput.value = "";
      nameInput.value = "";
      urlInput.value = "";
      badgeInput.value = "";
      descNlInput.value = "";
      descEnInput.value = "";
      pinnedInput.checked = false;
      const defaultCat = state.activeCategory !== "all" && state.activeCategory !== "pinned"
        ? state.activeCategory
        : (state.categories[0] ? state.categories[0].id : "ai");
      populateCategorySelect(defaultCat);
      deleteBtn.hidden = true;
    }

    modal.showModal();
    nameInput.focus();
  }

  function inferBadgeType(badgeText) {
    const low = (badgeText || "").toLowerCase();
    if (low.includes("werk") || low.includes("work")) return "work";
    if (low.includes("priv") || low.includes("eigen") || low.includes("personal")) return "personal";
    return undefined;
  }

  function handleSaveLink(event) {
    event.preventDefault();

    const id = document.getElementById("link-id").value;
    const title = document.getElementById("link-title").value.trim();
    const rawUrl = document.getElementById("link-url").value.trim();
    const normalized = normalizeUrl(rawUrl);

    if (!normalized) {
      showToast(t("toastInvalidUrl"));
      document.getElementById("link-url").focus();
      return;
    }

    let categoryId = document.getElementById("link-category").value;
    if (categoryId === "__new__") {
      const customLabel = document.getElementById("link-custom-category").value.trim();
      if (!customLabel) return;
      categoryId = slugify(customLabel);
      if (!state.categories.some(function (c) { return c.id === categoryId; })) {
        state.categories.push({
          id: categoryId,
          label: { nl: customLabel, en: customLabel }
        });
      }
    }

    const badge = document.getElementById("link-badge").value.trim();
    const descNl = document.getElementById("link-desc-nl").value.trim();
    const descEn = document.getElementById("link-desc-en").value.trim();
    const pinned = document.getElementById("link-pinned").checked;

    const existing = id ? state.links.find(function (l) { return l.id === id; }) : null;
    const payload = {
      id: id || (slugify(title) + "-" + Date.now().toString(36)),
      title: title,
      url: normalized,
      category: categoryId,
      pinned: pinned,
      desc: {
        nl: descNl || descEn || "",
        en: descEn || descNl || ""
      }
    };

    if (badge) {
      payload.badge = badge;
      const bType = inferBadgeType(badge);
      if (bType) payload.badgeType = bType;
    }

    if (existing && Array.isArray(existing.tags)) {
      payload.tags = existing.tags;
    }

    if (id) {
      const idx = state.links.findIndex(function (l) { return l.id === id; });
      if (idx !== -1) state.links[idx] = payload;
      showToast(t("toastUpdated"));
    } else {
      state.links.unshift(payload);
      showToast(t("toastAdded"));
    }

    saveLocalState();
    document.getElementById("link-modal").close();
    renderQuickLaunch();
    renderCategoryFilters();
    renderLinks();
  }

  function handleDeleteLink() {
    const id = document.getElementById("link-id").value;
    if (!id) return;
    if (!window.confirm(t("confirmDelete"))) return;
    state.links = state.links.filter(function (l) { return l.id !== id; });
    saveLocalState();
    document.getElementById("link-modal").close();
    renderQuickLaunch();
    renderCategoryFilters();
    renderLinks();
    showToast(t("toastDeleted"));
  }

  // --- Export / Sync ---
  function generateDataJsContent() {
    const fullExport = {
      quickLaunchIds: baseConfig.quickLaunchIds || [],
      cliCommands: baseConfig.cliCommands || [],
      categories: state.categories,
      links: state.links
    };

    return [
      "/**",
      " * wesfun.nl — Centrale M365, Azure, GitHub & AI Hub configuratie",
      " * Vervang site/data.js in GitHub en push naar `main` om automatisch te deployen.",
      " */",
      "",
      "window.WESFUN_SITE = " + JSON.stringify(fullExport, null, 2) + ";",
      ""
    ].join("\n");
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  // --- Event Binding ---
  function bindEvents() {
    document.getElementById("theme-toggle").addEventListener("click", function () {
      setTheme(state.theme === "dark" ? "light" : "dark");
    });

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLang(btn.getAttribute("data-lang"));
      });
    });

    document.querySelectorAll(".view-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setViewMode(btn.getAttribute("data-view-mode"));
      });
    });

    const searchInput = document.getElementById("search-input");
    searchInput.addEventListener("input", function (e) {
      state.searchQuery = e.target.value;
      renderLinks();
    });

    document.getElementById("clear-filters-btn").addEventListener("click", function () {
      state.searchQuery = "";
      state.activeCategory = "all";
      searchInput.value = "";
      renderCategoryFilters();
      renderLinks();
    });

    document.getElementById("open-add-btn").addEventListener("click", function () { openLinkModal(null); });

    const openManage = function () {
      document.getElementById("manage-modal").showModal();
    };
    document.getElementById("open-manage-btn").addEventListener("click", openManage);
    document.getElementById("banner-sync-btn").addEventListener("click", openManage);

    const openCli = function () {
      renderCliList();
      document.getElementById("cli-modal").showModal();
    };
    document.getElementById("open-cli-btn").addEventListener("click", openCli);
    document.getElementById("open-cli-action-btn").addEventListener("click", openCli);

    document.getElementById("refresh-status-btn").addEventListener("click", function () {
      fetchLiveStatus(true);
    });

    document.getElementById("refresh-news-btn").addEventListener("click", function () {
      fetchLiveNews(true);
    });

    document.getElementById("news-toggle-more-btn").addEventListener("click", function () {
      state.newsExpanded = !state.newsExpanded;
      renderNews();
    });

    document.querySelectorAll("[data-close-modal]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const dialog = document.getElementById(btn.getAttribute("data-close-modal"));
        if (dialog) dialog.close();
      });
    });

    document.querySelectorAll("dialog.modal").forEach(function (dialog) {
      dialog.addEventListener("click", function (e) {
        if (e.target === dialog) dialog.close();
      });
    });

    document.getElementById("link-category").addEventListener("change", toggleCustomCategoryField);
    document.getElementById("link-form").addEventListener("submit", handleSaveLink);
    document.getElementById("delete-link-btn").addEventListener("click", handleDeleteLink);

    document.getElementById("copy-datajs-btn").addEventListener("click", function () {
      const content = generateDataJsContent();
      copyToClipboard(content, t("toastCopied"));
    });

    document.getElementById("download-datajs-btn").addEventListener("click", function () {
      downloadFile("data.js", generateDataJsContent(), "application/javascript;charset=utf-8");
      showToast(t("toastDownloaded"));
    });

    document.getElementById("export-json-btn").addEventListener("click", function () {
      const json = JSON.stringify({ categories: state.categories, links: state.links }, null, 2);
      downloadFile("wesfun-links-backup.json", json, "application/json;charset=utf-8");
      showToast(t("toastExported"));
    });

    document.getElementById("import-json-input").addEventListener("change", function (e) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function () {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!Array.isArray(parsed.links)) throw new Error("Missing links array");
          state.links = parsed.links;
          if (Array.isArray(parsed.categories) && parsed.categories.length > 0) {
            state.categories = parsed.categories;
          }
          saveLocalState();
          renderQuickLaunch();
          renderCategoryFilters();
          renderLinks();
          document.getElementById("manage-modal").close();
          showToast(t("toastImported"));
        } catch (err) {
          showToast(t("toastImportError"));
        } finally {
          e.target.value = "";
        }
      };
      reader.readAsText(file);
    });

    document.getElementById("reset-defaults-btn").addEventListener("click", function () {
      if (!window.confirm(t("confirmReset"))) return;
      clearLocalState();
      renderQuickLaunch();
      renderCategoryFilters();
      renderLinks();
      document.getElementById("manage-modal").close();
      showToast(t("toastReset"));
    });

    document.addEventListener("keydown", function (e) {
      const tag = (e.target && e.target.tagName || "").toLowerCase();
      const inInput = tag === "input" || tag === "textarea" || tag === "select";

      if (e.key === "/" && !inInput && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        searchInput.focus();
      } else if (e.key === "Escape" && document.activeElement === searchInput && state.searchQuery) {
        state.searchQuery = "";
        searchInput.value = "";
        renderLinks();
      }
    });
  }

  // --- Init ---
  function startAutoRefresh() {
    setInterval(function () {
      if (!document.hidden) fetchLiveStatus(false);
    }, REFRESH_INTERVALS.statusMs);

    setInterval(function () {
      if (!document.hidden) fetchLiveNews(false);
    }, REFRESH_INTERVALS.newsMs);

    // Direct verversen bij terugkeren naar tabblad als interval verstreken is
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) return;
      const now = Date.now();
      if (now - lastStatusFetchMs >= REFRESH_INTERVALS.statusMs) {
        fetchLiveStatus(false);
      }
      if (now - lastNewsFetchMs >= REFRESH_INTERVALS.newsMs) {
        fetchLiveNews(false);
      }
    });

    // Houd klok en relatieve tijdstempels ("x min geleden") actueel
    setInterval(function () {
      updateClock();
      if (!document.hidden) {
        renderStatus();
        renderNews();
      }
    }, 60000);
  }

  function init() {
    const yearEl = document.getElementById("footer-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    loadLocalState();
    bindEvents();
    renderAll();
    fetchLiveStatus(false);
    fetchLiveNews(false);
    startAutoRefresh();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
