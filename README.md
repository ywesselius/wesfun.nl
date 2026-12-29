# wesfun.nl — M365, Azure, GitHub & AI Hub

Centrale startpagina en werkplek voor **Microsoft 365 Admin**, **Azure**, **GitHub**, **AI-tools** (o.a. Google Gemini, GitHub Copilot en zakelijke Microsoft 365 Copilot), handige cloud-hulpmiddelen, CLI-snelcommando's en het laatste **Microsoft 365 & Azure nieuws**. Gebouwd in dezelfde strakke minimalistische stijl (licht & donker thema, NL/EN) als [wesselius.nu](https://www.wesselius.nu).

## Structuur

```text
.
├── .github/workflows/deploy.yml  # Automatische deploy + 6-uurs M365 nieuws-refresh naar Vimexx
├── scripts/
│   ├── fetch-news.mjs            # Haalt officiële M365 & Azure RSS-feeds op
│   └── fetch-status.mjs          # Haalt actuele outage/statusinformatie op van 9 clouddiensten
└── site/                         # Alles in deze map wordt naar Vimexx geüpload
    ├── index.html                # Hoofdpagina van de hub
    ├── 404.html                  # Aangepaste 404-pagina
    ├── .htaccess                 # HTTPS-redirect, caching en beveiligingsheaders
    ├── favicon.svg               # SVG-icoon
    ├── data.js                   # Alle categorieën, links, dagelijkse stack & CLI-commando's
    ├── status.json               # Gegenereerde outage/status-snapshot (fallback)
    ├── status-data.js            # JS-snapshot voor directe statusweergave
    ├── news.json                 # Gegenereerde nieuws-snapshot (fallback)
    ├── news-data.js              # JS-snapshot voor directe weergave zonder wachttijd
    ├── api/
    │   ├── status.php            # Live parallelle outage-monitor op Vimexx (3 min cache)
    │   └── news.php              # Live server-side RSS-aggregator op Vimexx (15 min cache)
    └── assets/
        ├── styles.css            # Licht/donker design system
        └── app.js                # Zoeken (/), filters, pinnen, bewerken, status & live nieuws
```

## Functies

- **Dagelijkse stack-balk**: Directe toegang tot Google Gemini (Privé), GitHub Copilot (Privé), Microsoft 365 Copilot (Werk), M365 Admin, Entra, Intune, Azure Portal en GitHub.
- **Ruim 55 gecureerde links** verdeeld over 7 categorieën (`AI & Copilots`, `M365 Admin`, `Azure & Cloud`, `GitHub & Dev`, `M365 & Azure Tools`, `M365 Nieuws & Docs`, `Eigen Sites & Hosting`).
- **Outage & Service Status overzicht**: Live statusmonitor (met status-indicator in de header) voor **Microsoft 365**, **Microsoft Azure**, **Azure DevOps**, **GitHub & Copilot**, **Google Cloud & Gemini**, **Cloudflare**, **OpenAI / ChatGPT**, **Anthropic / Claude** en **Atlassian Cloud** via `api/status.php` (3 min cache + automatische browser-refresh elke 3 min), inclusief actieve storingsmeldingen en directe links naar M365 Tenant Health, Azure Service Health, Vimexx Status en Allestoringen.nl.
- **Laatste Microsoft 365 & Azure Nieuws**: Live gevoed vanuit officiële feeds (M365 Blog, M365 Roadmap, Azure Updates, Office 365 for IT Pros en Practical 365) via `api/news.php` op Vimexx (15 min cache + automatische browser-refresh elke 15 min) met 6-uurs snapshot-fallback via GitHub Actions.
- **CLI & Scripts cheatsheet**: Veelgebruikte PowerShell-, Graph-, Exchange-, Azure CLI-, Microsoft365DSC- en Maester-commando's met 1-klik kopieerfunctie.
- **Zelf beheren in de browser**: Voeg links toe, pin favorieten vast of bewerk omschrijvingen; gebruik **Beheer & Sync** om het bijgewerkte `site/data.js` te kopiëren/downloaden en via GitHub te publiceren.
- **Sneltoetsen**: druk `/` om direct te zoeken en `Esc` om het zoekveld te wissen.

## Deployen naar Vimexx via GitHub Actions (FTP)

### 1. FTP-account aanmaken in Vimexx DirectAdmin

1. Log in op [Mijn Vimexx](https://my.vimexx.nl) en open **DirectAdmin** voor `wesfun.nl`.
2. Ga naar **Account Manager → FTP Management** en klik op **Create FTP Account**.
3. Kies een gebruikersnaam (bijv. `github-deploy`) en een sterk wachtwoord.
4. Stel het pad in op **Domain** (`wesfun.nl`) of **Custom** naar:
   `/domains/wesfun.nl/public_html`
5. Noteer de FTP-servernaam (bijv. `ftp.wesfun.nl` of de servernaam uit DirectAdmin zoals `s123.webhostingserver.nl`), de volledige FTP-gebruikersnaam (vaak `github-deploy@wesfun.nl`) en het wachtwoord.

### 2. GitHub Secrets instellen

Ga in GitHub naar **ywesselius/wesfun.nl → Settings → Secrets and variables → Actions → New repository secret** en voeg toe:

| Secret | Verplicht | Voorbeeldwaarde |
| --- | --- | --- |
| `FTP_SERVER` | Ja | `ftp.wesfun.nl` (of `sXXX.webhostingserver.nl`) |
| `FTP_USERNAME` | Ja | `github-deploy@wesfun.nl` |
| `FTP_PASSWORD` | Ja | *(jouw FTP-wachtwoord)* |
| `FTP_SERVER_DIR` | Optioneel | `./` bij een domein-specifiek FTP-account, of `/domains/wesfun.nl/public_html/` bij het hoofd-DirectAdmin FTP-account |

### 3. Deploy starten

Elke push naar `main` (met wijzigingen in `site/` of `scripts/`) zet de website automatisch live. Je kunt de deploy ook handmatig starten via **Actions → Deploy wesfun.nl to Vimexx (FTP) → Run workflow**.

> **Veiligheid**: De workflow gebruikt `dangerous-clean-slate: false` en slaat `.well-known/`, `cgi-bin/`, `stats/` en `invest/` over, zodat bestaande submappen en SSL-certificaten onaangetast blijven.

## Lokaal testen

```powershell
# Optioneel: ververs het M365 & Azure nieuws
node scripts/fetch-news.mjs

# Start een lokale webserver in de map site/
npx --yes serve site
```
