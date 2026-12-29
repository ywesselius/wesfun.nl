/**
 * wesfun.nl — Centrale M365, Azure, GitHub & AI Hub configuratie
 * Vervang site/data.js in GitHub en push naar `main` om automatisch te deployen.
 */

window.WESFUN_SITE = {
  "quickLaunchIds": [
    "gemini",
    "github-copilot",
    "m365-copilot",
    "m365-admin",
    "entra-admin",
    "intune-admin",
    "azure-portal",
    "github-profile"
  ],
  "cliCommands": [
    {
      "title": {
        "nl": "Microsoft Graph — Verbinden (lezen)",
        "en": "Microsoft Graph — Connect (read)"
      },
      "cmd": "Connect-MgGraph -Scopes 'User.Read.All','Directory.Read.All','Policy.Read.All'"
    },
    {
      "title": {
        "nl": "Exchange Online — Verbinden",
        "en": "Exchange Online — Connect"
      },
      "cmd": "Connect-ExchangeOnline -ShowBanner:$false"
    },
    {
      "title": {
        "nl": "Microsoft Teams — Verbinden",
        "en": "Microsoft Teams — Connect"
      },
      "cmd": "Connect-MicrosoftTeams"
    },
    {
      "title": {
        "nl": "SharePoint Online — Verbinden",
        "en": "SharePoint Online — Connect"
      },
      "cmd": "Connect-SPOService -Url https://<tenant>-admin.sharepoint.com"
    },
    {
      "title": {
        "nl": "Azure PowerShell — Verbinden & Subscriptions",
        "en": "Azure PowerShell — Connect & Subscriptions"
      },
      "cmd": "Connect-AzAccount; Get-AzSubscription | Format-Table Name, Id, State"
    },
    {
      "title": {
        "nl": "Azure CLI — Inloggen & account tonen",
        "en": "Azure CLI — Login & show account"
      },
      "cmd": "az login && az account show --output table"
    },
    {
      "title": {
        "nl": "Microsoft365DSC — Configuratie exporteren",
        "en": "Microsoft365DSC — Export configuration"
      },
      "cmd": "Export-M365DSCConfiguration -Components @('AADConditionalAccessPolicy','EXOTransportRule') -Path .\\M365Export"
    },
    {
      "title": {
        "nl": "Maester — M365 & Entra security audit draaien",
        "en": "Maester — Run M365 & Entra security audit"
      },
      "cmd": "Connect-Maester; Invoke-Maester -OutputHtmlFile .\\maester-report.html"
    },
    {
      "title": {
        "nl": "Entra Tenant ID opzoeken via domein (REST)",
        "en": "Lookup Entra Tenant ID by domain (REST)"
      },
      "cmd": "(Invoke-RestMethod 'https://login.microsoftonline.com/<domain>/.well-known/openid-configuration').token_endpoint.Split('/')[3]"
    },
    {
      "title": {
        "nl": "GitHub CLI — Status & recente workflow runs",
        "en": "GitHub CLI — Status & recent workflow runs"
      },
      "cmd": "gh auth status && gh run list --limit 5"
    }
  ],
  "categories": [
    {
      "id": "ai",
      "label": {
        "nl": "AI & Copilots",
        "en": "AI & Copilots"
      }
    },
    {
      "id": "m365",
      "label": {
        "nl": "M365 Admin",
        "en": "M365 Admin"
      }
    },
    {
      "id": "azure",
      "label": {
        "nl": "Azure & Cloud",
        "en": "Azure & Cloud"
      }
    },
    {
      "id": "github",
      "label": {
        "nl": "GitHub & Dev",
        "en": "GitHub & Dev"
      }
    },
    {
      "id": "tools",
      "label": {
        "nl": "M365 & Azure Tools",
        "en": "M365 & Azure Tools"
      }
    },
    {
      "id": "news",
      "label": {
        "nl": "M365 Nieuws & Docs",
        "en": "M365 News & Docs"
      }
    },
    {
      "id": "personal",
      "label": {
        "nl": "Eigen Sites & Hosting",
        "en": "My Sites & Hosting"
      }
    }
  ],
  "links": [
    {
      "id": "gemini",
      "title": "Google Gemini",
      "url": "https://gemini.google.com",
      "category": "ai",
      "pinned": true,
      "badge": "Privé",
      "badgeType": "personal",
      "tags": [
        "ai",
        "google",
        "llm",
        "chat",
        "prive"
      ],
      "desc": {
        "nl": "Persoonlijke Gemini AI-assistent voor onderzoek, tekst, code en dagelijkse vraagstukken.",
        "en": "Personal Google Gemini AI assistant for research, writing, code, and daily tasks."
      }
    },
    {
      "id": "github-copilot",
      "title": "GitHub Copilot",
      "url": "https://github.com/copilot",
      "category": "ai",
      "pinned": false,
      "badge": "Privé",
      "badgeType": "personal",
      "tags": [
        "ai",
        "github",
        "coding",
        "chat",
        "prive"
      ],
      "desc": {
        "nl": "Persoonlijke GitHub Copilot Chat, code-suggesties, agents en PR-reviews.",
        "en": "Personal GitHub Copilot Chat, code suggestions, agents, and PR reviews."
      }
    },
    {
      "id": "m365-copilot",
      "title": "Microsoft 365 Copilot",
      "url": "https://m365.cloud.microsoft/chat",
      "category": "ai",
      "pinned": false,
      "badge": "Werk",
      "badgeType": "work",
      "tags": [
        "ai",
        "copilot",
        "microsoft",
        "werk",
        "teams",
        "outlook"
      ],
      "desc": {
        "nl": "Zakelijke Microsoft 365 Copilot gekoppeld aan Teams, Outlook, SharePoint en documenten.",
        "en": "Work Microsoft 365 Copilot grounded in Teams, Outlook, SharePoint, and documents."
      }
    },
    {
      "id": "copilot-studio",
      "title": "Copilot Studio",
      "url": "https://copilotstudio.microsoft.com",
      "category": "ai",
      "pinned": false,
      "badge": "Werk",
      "badgeType": "work",
      "tags": [
        "ai",
        "agents",
        "power platform",
        "copilot"
      ],
      "desc": {
        "nl": "Bouw, configureer en publiceer eigen AI-agents en workflows binnen Microsoft 365.",
        "en": "Build, configure, and publish custom AI agents and workflows for Microsoft 365."
      }
    },
    {
      "id": "ai-foundry",
      "title": "Microsoft AI Foundry",
      "url": "https://ai.azure.com",
      "category": "ai",
      "pinned": false,
      "tags": [
        "ai",
        "azure",
        "openai",
        "models",
        "agents"
      ],
      "desc": {
        "nl": "Azure AI-modellen, agents, evaluaties, prompt flow en deployments beheren.",
        "en": "Manage Azure AI models, agents, evaluations, and enterprise deployments."
      }
    },
    {
      "id": "google-ai-studio",
      "title": "Google AI Studio",
      "url": "https://aistudio.google.com",
      "category": "ai",
      "pinned": false,
      "badge": "Privé",
      "badgeType": "personal",
      "tags": [
        "ai",
        "gemini",
        "api",
        "prompts"
      ],
      "desc": {
        "nl": "Direct Gemini-modellen testen, systeemprompts verfijnen en API-keys beheren.",
        "en": "Test Gemini models directly, iterate on prompts, and manage API keys."
      }
    },
    {
      "id": "notebooklm",
      "title": "Google NotebookLM",
      "url": "https://notebooklm.google.com",
      "category": "ai",
      "pinned": false,
      "tags": [
        "ai",
        "google",
        "docs",
        "research",
        "audio"
      ],
      "desc": {
        "nl": "AI-onderzoeksassistent op basis van eigen documentatie, PDF's en whitepapers.",
        "en": "AI research notebook grounded in your own docs, PDFs, and whitepapers."
      }
    },
    {
      "id": "claude",
      "title": "Claude",
      "url": "https://claude.ai",
      "category": "ai",
      "pinned": false,
      "tags": [
        "ai",
        "anthropic",
        "code",
        "architectuur"
      ],
      "desc": {
        "nl": "Anthropic AI voor diepgaande architectuurvraagstukken, documentanalyse en scripts.",
        "en": "Anthropic AI for architecture reasoning, long documents, and clean code."
      }
    },
    {
      "id": "chatgpt",
      "title": "ChatGPT",
      "url": "https://chatgpt.com",
      "category": "ai",
      "pinned": false,
      "tags": [
        "ai",
        "openai",
        "chat",
        "scripts"
      ],
      "desc": {
        "nl": "OpenAI assistent voor brainstormen, PowerShell/Bicep-voorbeelden en tekstwerk.",
        "en": "OpenAI assistant for brainstorming, PowerShell/Bicep examples, and writing."
      }
    },
    {
      "id": "perplexity",
      "title": "Perplexity",
      "url": "https://www.perplexity.ai",
      "category": "ai",
      "pinned": false,
      "tags": [
        "ai",
        "search",
        "research",
        "sources"
      ],
      "desc": {
        "nl": "AI-zoekmachine met directe bronvermelding, ideaal voor snelle IT- en cloudresearch.",
        "en": "AI answer engine with live citations, ideal for fast IT and cloud research."
      }
    },
    {
      "id": "copilot-prompt-gallery",
      "title": "Copilot Prompt Gallery",
      "url": "https://copilot.cloud.microsoft/prompts",
      "category": "ai",
      "pinned": false,
      "badge": "Werk",
      "badgeType": "work",
      "tags": [
        "copilot",
        "prompts",
        "m365"
      ],
      "desc": {
        "nl": "Officiële bibliotheek met slimme prompts voor Teams, Outlook, Word en Excel.",
        "en": "Official gallery of proven prompts for Teams, Outlook, Word, and Excel."
      }
    },
    {
      "id": "m365-admin",
      "title": "M365 Admin Center",
      "url": "https://admin.microsoft.com",
      "category": "m365",
      "pinned": true,
      "badge": "Admin",
      "tags": [
        "m365",
        "microsoft",
        "users",
        "licenses",
        "tenant"
      ],
      "desc": {
        "nl": "Centraal beheerportaal voor gebruikers, licenties, domeinen, rollen en service health.",
        "en": "Central portal for users, licenses, domains, roles, and tenant health."
      }
    },
    {
      "id": "entra-admin",
      "title": "Microsoft Entra Admin",
      "url": "https://entra.microsoft.com",
      "category": "m365",
      "pinned": false,
      "badge": "Identity",
      "tags": [
        "entra",
        "azure ad",
        "conditional access",
        "pim",
        "sso",
        "mfa"
      ],
      "desc": {
        "nl": "Identiteiten, Conditional Access, app-registraties, PIM, MFA en sign-in logs.",
        "en": "Identities, Conditional Access, app registrations, PIM, MFA, and sign-in logs."
      }
    },
    {
      "id": "intune-admin",
      "title": "Microsoft Intune",
      "url": "https://intune.microsoft.com",
      "category": "m365",
      "pinned": false,
      "badge": "Endpoint",
      "tags": [
        "intune",
        "mdm",
        "autopilot",
        "compliance",
        "devices"
      ],
      "desc": {
        "nl": "Endpoint management, Windows Autopilot, compliance policies, apps en updates.",
        "en": "Endpoint management, Windows Autopilot, compliance policies, apps, and updates."
      }
    },
    {
      "id": "defender-portal",
      "title": "Microsoft Defender",
      "url": "https://security.microsoft.com",
      "category": "m365",
      "pinned": false,
      "badge": "Security",
      "tags": [
        "defender",
        "security",
        "xdr",
        "hunting",
        "secure score",
        "kql"
      ],
      "desc": {
        "nl": "Security-incidenten, Defender XDR, e-mailbeveiliging, hunting en Secure Score.",
        "en": "Security incidents, Defender XDR, email protection, hunting, and Secure Score."
      }
    },
    {
      "id": "purview-portal",
      "title": "Microsoft Purview",
      "url": "https://purview.microsoft.com",
      "category": "m365",
      "pinned": false,
      "badge": "Compliance",
      "tags": [
        "purview",
        "dlp",
        "labels",
        "audit",
        "governance",
        "copilot"
      ],
      "desc": {
        "nl": "Data governance, sensitivity labels, DLP, audit logs en DSPM voor AI / Copilot.",
        "en": "Data governance, sensitivity labels, DLP, audit logs, and DSPM for AI."
      }
    },
    {
      "id": "exchange-admin",
      "title": "Exchange Admin Center",
      "url": "https://admin.exchange.microsoft.com",
      "category": "m365",
      "pinned": false,
      "tags": [
        "exchange",
        "mail",
        "mailflow",
        "message trace",
        "dkim"
      ],
      "desc": {
        "nl": "Mailboxen, shared mailboxes, mailflow-regels, connectors en message trace.",
        "en": "Mailboxes, shared mailboxes, transport rules, connectors, and message trace."
      }
    },
    {
      "id": "sharepoint-admin",
      "title": "SharePoint Admin",
      "url": "https://admin.microsoft.com/sharepoint",
      "category": "m365",
      "pinned": false,
      "tags": [
        "sharepoint",
        "onedrive",
        "sites",
        "sharing"
      ],
      "desc": {
        "nl": "SharePoint-sites, OneDrive-opslag, extern delen en toegangsbeleid beheren.",
        "en": "Manage SharePoint sites, OneDrive storage, external sharing, and policies."
      }
    },
    {
      "id": "teams-admin",
      "title": "Teams Admin Center",
      "url": "https://admin.teams.microsoft.com",
      "category": "m365",
      "pinned": false,
      "tags": [
        "teams",
        "voice",
        "meetings",
        "policies"
      ],
      "desc": {
        "nl": "Teams-beleid, vergaderinstellingen, Teams Phone, apps en call analytics.",
        "en": "Teams policies, meetings, Teams Phone, app permissions, and call analytics."
      }
    },
    {
      "id": "m365-message-center",
      "title": "M365 Message Center",
      "url": "https://admin.microsoft.com/Adminportal/Home#/MessageCenter",
      "category": "m365",
      "pinned": false,
      "tags": [
        "message center",
        "updates",
        "changes",
        "m365"
      ],
      "desc": {
        "nl": "Direct naar aankondigingen, aankomende wijzigingen en actiepunten voor je tenant.",
        "en": "Direct link to upcoming tenant changes, retirements, and admin advisories."
      }
    },
    {
      "id": "m365-service-health",
      "title": "M365 Service Health",
      "url": "https://admin.microsoft.com/Adminportal/Home#/servicehealth",
      "category": "m365",
      "pinned": false,
      "tags": [
        "health",
        "outage",
        "incidents",
        "status"
      ],
      "desc": {
        "nl": "Actuele storingen, incidenten en post-incident rapporten binnen Microsoft 365.",
        "en": "Live advisories, active incidents, and post-incident reports for your tenant."
      }
    },
    {
      "id": "power-platform-admin",
      "title": "Power Platform Admin",
      "url": "https://admin.powerplatform.microsoft.com",
      "category": "m365",
      "pinned": false,
      "tags": [
        "power platform",
        "power automate",
        "power apps",
        "copilot studio"
      ],
      "desc": {
        "nl": "Omgevingen, DLP-beleid, capaciteit en governance voor Power Automate & Apps.",
        "en": "Environments, DLP policies, capacity, and governance for Power Automate & Apps."
      }
    },
    {
      "id": "azure-portal",
      "title": "Azure Portal",
      "url": "https://portal.azure.com",
      "category": "azure",
      "pinned": true,
      "badge": "Cloud",
      "tags": [
        "azure",
        "subscriptions",
        "resources",
        "iam",
        "vnet"
      ],
      "desc": {
        "nl": "Hoofdportaal voor Azure subscriptions, resource groups, netwerken, IAM en monitoring.",
        "en": "Main portal for Azure subscriptions, resource groups, networking, IAM, and monitoring."
      }
    },
    {
      "id": "azure-devops",
      "title": "Azure DevOps",
      "url": "https://dev.azure.com",
      "category": "azure",
      "pinned": false,
      "tags": [
        "azure",
        "devops",
        "pipelines",
        "boards",
        "repos"
      ],
      "desc": {
        "nl": "Pipelines, Boards, Repos en Artifacts voor enterprise CI/CD en projectbeheer.",
        "en": "Pipelines, Boards, Repos, and Artifacts for enterprise CI/CD and planning."
      }
    },
    {
      "id": "azure-status",
      "title": "Azure Status",
      "url": "https://azure.status.microsoft",
      "category": "azure",
      "pinned": false,
      "tags": [
        "azure",
        "status",
        "outage",
        "west europe"
      ],
      "desc": {
        "nl": "Wereldwijde servicestatus en regionale incidenten voor West Europe en andere regio's.",
        "en": "Global service health status and regional incidents across Azure regions."
      }
    },
    {
      "id": "azure-pricing",
      "title": "Azure Pricing Calculator",
      "url": "https://azure.microsoft.com/pricing/calculator/",
      "category": "azure",
      "pinned": false,
      "tags": [
        "azure",
        "cost",
        "pricing",
        "finops"
      ],
      "desc": {
        "nl": "Kostenramingen maken en scenario's doorrekenen voor Azure workloads.",
        "en": "Estimate monthly costs and compare architectures for Azure workloads."
      }
    },
    {
      "id": "azure-architecture",
      "title": "Azure Architecture Center",
      "url": "https://learn.microsoft.com/azure/architecture/",
      "category": "azure",
      "pinned": false,
      "tags": [
        "azure",
        "waf",
        "caf",
        "landing zone",
        "architecture"
      ],
      "desc": {
        "nl": "Referentie-architecturen, Well-Architected Framework en Cloud Adoption Framework.",
        "en": "Reference architectures, Well-Architected Framework, and Cloud Adoption guidance."
      }
    },
    {
      "id": "azure-bicep",
      "title": "Azure Bicep Docs",
      "url": "https://learn.microsoft.com/azure/azure-resource-manager/bicep/",
      "category": "azure",
      "pinned": false,
      "tags": [
        "bicep",
        "iac",
        "arm",
        "azure",
        "avm"
      ],
      "desc": {
        "nl": "Infrastructure as Code documentatie, resource-referenties en Azure Verified Modules.",
        "en": "Infrastructure as Code documentation, resource references, and Verified Modules."
      }
    },
    {
      "id": "azure-charts",
      "title": "Azure Charts",
      "url": "https://azurecharts.com",
      "category": "azure",
      "pinned": false,
      "tags": [
        "azure",
        "sla",
        "regions",
        "heatmap",
        "updates"
      ],
      "desc": {
        "nl": "Visueel overzicht van Azure-services, regio-beschikbaarheid, SLA's en update-trends.",
        "en": "Visual explorer of Azure services, regional availability, SLAs, and update heatmaps."
      }
    },
    {
      "id": "azure-speed",
      "title": "Azure Speed Test",
      "url": "https://www.azurespeed.com",
      "category": "azure",
      "pinned": false,
      "tags": [
        "azure",
        "latency",
        "network",
        "speed"
      ],
      "desc": {
        "nl": "Test netwerklatency naar West Europe, North Europe en overige Azure-regio's.",
        "en": "Measure real-time latency to West Europe, North Europe, and global Azure regions."
      }
    },
    {
      "id": "kql-docs",
      "title": "KQL & Resource Graph",
      "url": "https://learn.microsoft.com/kusto/query/",
      "category": "azure",
      "pinned": false,
      "tags": [
        "kql",
        "sentinel",
        "log analytics",
        "defender",
        "query"
      ],
      "desc": {
        "nl": "Kusto Query Language referentie voor Log Analytics, Sentinel, Defender en Resource Graph.",
        "en": "Kusto Query Language reference for Log Analytics, Sentinel, Defender, and Resource Graph."
      }
    },
    {
      "id": "github-profile",
      "title": "GitHub (ywesselius)",
      "url": "https://github.com/ywesselius",
      "category": "github",
      "pinned": true,
      "badge": "Privé",
      "badgeType": "personal",
      "tags": [
        "github",
        "repos",
        "actions",
        "git"
      ],
      "desc": {
        "nl": "Eigen GitHub-profiel met repositories (wesfun.nl, wesselius.nu), Actions en stars.",
        "en": "Personal GitHub profile with repositories, Actions workflows, and stars."
      }
    },
    {
      "id": "github-home",
      "title": "GitHub Dashboard",
      "url": "https://github.com",
      "category": "github",
      "pinned": false,
      "tags": [
        "github",
        "issues",
        "pull requests",
        "notifications"
      ],
      "desc": {
        "nl": "Startpagina met recente activiteit, pull requests, issues en notificaties.",
        "en": "Home feed with recent activity, pull requests, issues, and notifications."
      }
    },
    {
      "id": "github-gists",
      "title": "GitHub Gists",
      "url": "https://gist.github.com",
      "category": "github",
      "pinned": false,
      "tags": [
        "github",
        "snippets",
        "powershell",
        "scripts"
      ],
      "desc": {
        "nl": "Snelle code-snippets delen en bewaren voor PowerShell, KQL, Bicep en YAML.",
        "en": "Store and share quick PowerShell, KQL, Bicep, and YAML snippets."
      }
    },
    {
      "id": "github-status",
      "title": "GitHub Status",
      "url": "https://www.githubstatus.com",
      "category": "github",
      "pinned": false,
      "tags": [
        "github",
        "status",
        "actions",
        "copilot"
      ],
      "desc": {
        "nl": "Realtime status van Git operations, GitHub Actions, Copilot en Packages.",
        "en": "Real-time status for Git operations, GitHub Actions, Copilot, and Packages."
      }
    },
    {
      "id": "m365dsc",
      "title": "Microsoft365DSC",
      "url": "https://microsoft365dsc.com",
      "category": "github",
      "pinned": true,
      "tags": [
        "m365dsc",
        "powershell",
        "iac",
        "dsc",
        "config",
        "github"
      ],
      "desc": {
        "nl": "Desired State Configuration voor Microsoft 365: exporteer, vergelijk en beheer tenants als code.",
        "en": "Desired State Configuration for Microsoft 365: export, drift-detect, and manage tenants as code."
      }
    },
    {
      "id": "powershell-gallery",
      "title": "PowerShell Gallery",
      "url": "https://www.powershellgallery.com",
      "category": "github",
      "pinned": false,
      "tags": [
        "powershell",
        "modules",
        "microsoft.graph",
        "az"
      ],
      "desc": {
        "nl": "Officiële PowerShell-modules zoals Microsoft.Graph, Az en ExchangeOnlineManagement.",
        "en": "Official PowerShell modules including Microsoft.Graph, Az, and ExchangeOnlineManagement."
      }
    },
    {
      "id": "vscode-web",
      "title": "VS Code Web",
      "url": "https://vscode.dev",
      "category": "github",
      "pinned": false,
      "tags": [
        "vscode",
        "editor",
        "github",
        "browser"
      ],
      "desc": {
        "nl": "Direct GitHub-repositories en bestanden bewerken in de browser zonder lokale setup.",
        "en": "Edit GitHub repositories and files directly in your browser with zero setup."
      }
    },
    {
      "id": "regex101",
      "title": "Regex101",
      "url": "https://regex101.com",
      "category": "github",
      "pinned": false,
      "tags": [
        "regex",
        "dlp",
        "transport rules",
        "dev"
      ],
      "desc": {
        "nl": "Reguliere expressies bouwen en debuggen voor Exchange transport rules, DLP en scripts.",
        "en": "Build and debug regular expressions for mailflow rules, DLP, and scripts."
      }
    },
    {
      "id": "msportals",
      "title": "msportals.io",
      "url": "https://msportals.io",
      "category": "tools",
      "pinned": true,
      "tags": [
        "portals",
        "m365",
        "azure",
        "entra",
        "directory"
      ],
      "desc": {
        "nl": "De ultieme doorzoekbare directory van alle Microsoft 365, Entra en Azure admin-portalen.",
        "en": "The complete searchable directory of all Microsoft 365, Entra, and Azure admin portals."
      }
    },
    {
      "id": "m365maps",
      "title": "M365 Maps",
      "url": "https://m365maps.com",
      "category": "tools",
      "pinned": true,
      "tags": [
        "licenses",
        "e3",
        "e5",
        "business premium",
        "copilot",
        "matrix"
      ],
      "desc": {
        "nl": "Onmisbare visuele licentiematrixen voor Microsoft 365 E3, E5, F3, Business Premium en Copilot.",
        "en": "Essential visual licensing diagrams for Microsoft 365 E3, E5, F3, Business Premium, and Copilot."
      }
    },
    {
      "id": "graph-explorer",
      "title": "Microsoft Graph Explorer",
      "url": "https://developer.microsoft.com/graph/graph-explorer",
      "category": "tools",
      "pinned": true,
      "tags": [
        "graph",
        "api",
        "rest",
        "permissions",
        "m365"
      ],
      "desc": {
        "nl": "Interactief Microsoft Graph API-queries uitvoeren, payloads testen en permissions checken.",
        "en": "Interactively run Microsoft Graph API queries, inspect payloads, and check permissions."
      }
    },
    {
      "id": "jwt-ms",
      "title": "jwt.ms",
      "url": "https://jwt.ms",
      "category": "tools",
      "pinned": false,
      "tags": [
        "jwt",
        "token",
        "entra",
        "oauth",
        "claims"
      ],
      "desc": {
        "nl": "Microsoft Entra ID access- en ID-tokens direct decoderen en claims inspecteren.",
        "en": "Decode Microsoft Entra ID access and ID tokens and inspect claims instantly."
      }
    },
    {
      "id": "maester",
      "title": "Maester",
      "url": "https://maester.dev",
      "category": "tools",
      "pinned": false,
      "tags": [
        "security",
        "pester",
        "audit",
        "entra",
        "m365",
        "cisa"
      ],
      "desc": {
        "nl": "Geautomatiseerde PowerShell security-testset voor Microsoft 365 en Entra ID configuraties.",
        "en": "Automated PowerShell security test framework for Microsoft 365 and Entra ID."
      }
    },
    {
      "id": "cmd-ms",
      "title": "cmd.ms",
      "url": "https://cmd.ms",
      "category": "tools",
      "pinned": false,
      "tags": [
        "shortcuts",
        "portals",
        "quick",
        "m365",
        "azure"
      ],
      "desc": {
        "nl": "Supersnelle shortlinks (zoals ca.cmd.ms, intune.cmd.ms) naar elk Microsoft cloud-onderdeel.",
        "en": "Lightning-fast command shortcuts (like ca.cmd.ms) for every Microsoft cloud blade."
      }
    },
    {
      "id": "testconnectivity",
      "title": "Remote Connectivity Analyzer",
      "url": "https://testconnectivity.microsoft.com",
      "category": "tools",
      "pinned": false,
      "tags": [
        "exchange",
        "autodiscover",
        "mailflow",
        "teams",
        "diagnostics"
      ],
      "desc": {
        "nl": "Officiële Microsoft-tool voor testen van Exchange, Autodiscover, SMTP en Teams.",
        "en": "Official Microsoft diagnostic tool for Exchange, Autodiscover, SMTP, and Teams."
      }
    },
    {
      "id": "mha",
      "title": "Message Header Analyzer",
      "url": "https://mha.azurewebsites.net",
      "category": "tools",
      "pinned": false,
      "tags": [
        "mail",
        "headers",
        "spf",
        "dkim",
        "dmarc",
        "exchange"
      ],
      "desc": {
        "nl": "Analyseer e-mailheaders, mail-hops, vertragingen, SPF, DKIM en DMARC-resultaten.",
        "en": "Inspect email headers, routing hops, delays, and SPF/DKIM/DMARC authentication."
      }
    },
    {
      "id": "mxtoolbox",
      "title": "MXToolbox",
      "url": "https://mxtoolbox.com",
      "category": "tools",
      "pinned": false,
      "tags": [
        "dns",
        "mx",
        "spf",
        "dkim",
        "dmarc",
        "blacklist"
      ],
      "desc": {
        "nl": "Controleer DNS-records, MX, SPF, DKIM, DMARC en eventuele blacklist-vermeldingen.",
        "en": "Inspect DNS records, MX, SPF, DKIM, DMARC, and mail server blacklists."
      }
    },
    {
      "id": "whatismytenantid",
      "title": "What Is My Tenant ID",
      "url": "https://www.whatismytenantid.com",
      "category": "tools",
      "pinned": false,
      "tags": [
        "tenant",
        "entra",
        "guid",
        "domain"
      ],
      "desc": {
        "nl": "Vind in één seconde de Microsoft Entra Tenant ID bij elke zakelijke domeinnaam.",
        "en": "Find the Microsoft Entra Tenant ID for any verified domain in one click."
      }
    },
    {
      "id": "cidr-xyz",
      "title": "CIDR.xyz",
      "url": "https://cidr.xyz",
      "category": "tools",
      "pinned": false,
      "tags": [
        "networking",
        "subnet",
        "vnet",
        "azure",
        "ipv4"
      ],
      "desc": {
        "nl": "Visuele IPv4 subnet- en CIDR-calculator voor Azure VNet-ontwerp en NSG-regels.",
        "en": "Interactive IPv4 subnet and CIDR calculator for Azure VNet planning and NSGs."
      }
    },
    {
      "id": "azure-ip-ranges",
      "title": "Azure IP Ranges & Service Tags",
      "url": "https://www.microsoft.com/en-us/download/details.aspx?id=56519",
      "category": "tools",
      "pinned": false,
      "tags": [
        "azure",
        "ip",
        "firewall",
        "service tags"
      ],
      "desc": {
        "nl": "Wekelijks bijgewerkte JSON met publieke Azure IP-reeksen en Service Tags voor firewalls.",
        "en": "Weekly JSON download of Azure public IP ranges and Service Tags for firewalls."
      }
    },
    {
      "id": "m365-endpoints",
      "title": "M365 URLs & IP Address Ranges",
      "url": "https://learn.microsoft.com/microsoft-365/enterprise/urls-and-ip-address-ranges",
      "category": "tools",
      "pinned": false,
      "tags": [
        "m365",
        "firewall",
        "proxy",
        "endpoints",
        "networking"
      ],
      "desc": {
        "nl": "Officiële lijst met vereiste M365-URL's, poorten en IP-reeksen voor firewall/proxy-configuratie.",
        "en": "Official Microsoft 365 endpoints, ports, and IP ranges for firewall and proxy rules."
      }
    },
    {
      "id": "m365-roadmap",
      "title": "Microsoft 365 Roadmap",
      "url": "https://www.microsoft.com/microsoft-365/roadmap",
      "category": "news",
      "pinned": true,
      "tags": [
        "roadmap",
        "m365",
        "features",
        "news"
      ],
      "desc": {
        "nl": "Overzicht van alle geplande, in ontwikkeling zijnde en uitgerolde Microsoft 365 functies.",
        "en": "Track all in-development, rolling-out, and launched Microsoft 365 features."
      }
    },
    {
      "id": "m365-blog",
      "title": "Microsoft 365 Blog",
      "url": "https://www.microsoft.com/en-us/microsoft-365/blog/",
      "category": "news",
      "pinned": false,
      "tags": [
        "blog",
        "m365",
        "copilot",
        "news"
      ],
      "desc": {
        "nl": "Officiële Microsoft-aankondigingen rond Microsoft 365, Teams, Copilot en security.",
        "en": "Official Microsoft announcements covering Microsoft 365, Teams, Copilot, and security."
      }
    },
    {
      "id": "tech-community",
      "title": "Microsoft Tech Community",
      "url": "https://techcommunity.microsoft.com",
      "category": "news",
      "pinned": false,
      "tags": [
        "community",
        "intune",
        "entra",
        "exchange",
        "blogs"
      ],
      "desc": {
        "nl": "Technische productblogs van Microsoft-teams voor Entra, Intune, Exchange, Teams en Azure.",
        "en": "Engineering blogs from Microsoft product teams for Entra, Intune, Exchange, and Azure."
      }
    },
    {
      "id": "azure-updates",
      "title": "Azure Updates",
      "url": "https://azure.microsoft.com/updates",
      "category": "news",
      "pinned": false,
      "tags": [
        "azure",
        "updates",
        "ga",
        "preview",
        "retirements"
      ],
      "desc": {
        "nl": "Laatste Azure-releases, previews, GA-aankondigingen en service-retirements.",
        "en": "Latest Azure releases, public previews, GA milestones, and retirement notices."
      }
    },
    {
      "id": "office365itpros",
      "title": "Office 365 for IT Pros",
      "url": "https://office365itpros.com",
      "category": "news",
      "pinned": false,
      "tags": [
        "m365",
        "news",
        "powershell",
        "graph",
        "tony redmond"
      ],
      "desc": {
        "nl": "Diepgaande praktijkartikelen over M365-wijzigingen, Graph PowerShell en tenantbeheer.",
        "en": "In-depth practical articles on M365 changes, Graph PowerShell, and tenant admin."
      }
    },
    {
      "id": "practical365",
      "title": "Practical 365",
      "url": "https://practical365.com",
      "category": "news",
      "pinned": false,
      "tags": [
        "m365",
        "exchange",
        "teams",
        "security",
        "news"
      ],
      "desc": {
        "nl": "Praktische handleidingen, nieuwsanalyses en best practices voor Microsoft 365-beheerders.",
        "en": "Practical guides, news analysis, and best practices for Microsoft 365 admins."
      }
    },
    {
      "id": "petri",
      "title": "Petri IT Knowledgebase",
      "url": "https://petri.com",
      "category": "news",
      "pinned": false,
      "tags": [
        "news",
        "enterprise",
        "m365",
        "azure",
        "windows"
      ],
      "desc": {
        "nl": "Dagelijks enterprise IT-nieuws, Microsoft 365-updates en cloud-achtergronden.",
        "en": "Daily enterprise IT news, Microsoft 365 coverage, and cloud analysis."
      }
    },
    {
      "id": "microsoft-learn",
      "title": "Microsoft Learn",
      "url": "https://learn.microsoft.com",
      "category": "news",
      "pinned": false,
      "tags": [
        "docs",
        "learn",
        "certifications",
        "azure",
        "m365"
      ],
      "desc": {
        "nl": "Officiële documentatie, leerpaden en certificeringen voor Azure en Microsoft 365.",
        "en": "Official documentation, learning paths, and certifications for Azure and M365."
      }
    },
    {
      "id": "microsoft-status",
      "title": "Microsoft Cloud Status",
      "url": "https://status.cloud.microsoft",
      "category": "news",
      "pinned": false,
      "tags": [
        "status",
        "outage",
        "m365",
        "cloud"
      ],
      "desc": {
        "nl": "Publieke statuspagina voor grootschalige Microsoft 365- en cloudstoringen.",
        "en": "Public status page for widespread Microsoft 365 and cloud service incidents."
      }
    },
    {
      "id": "wesselius-nu",
      "title": "wesselius.nu",
      "url": "https://www.wesselius.nu",
      "category": "personal",
      "pinned": false,
      "badge": "Eigen site",
      "badgeType": "personal",
      "tags": [
        "wesselius",
        "financieel",
        "media",
        "hub"
      ],
      "desc": {
        "nl": "Zuster-startpagina voor financieel nieuws, beurskoersen en media.",
        "en": "Sister startpage for financial news, markets, and media."
      }
    },
    {
      "id": "invest-wesfun",
      "title": "Invest wesfun",
      "url": "https://invest.wesfun.nl",
      "category": "personal",
      "pinned": false,
      "badge": "Eigen site",
      "badgeType": "personal",
      "tags": [
        "invest",
        "wesfun",
        "portfolio"
      ],
      "desc": {
        "nl": "Persoonlijk investeringsoverzicht en beleggingsportaal op wesfun.nl.",
        "en": "Personal investment overview and portfolio portal on wesfun.nl."
      }
    },
    {
      "id": "vimexx",
      "title": "Vimexx Mijn Account",
      "url": "https://my.vimexx.nl",
      "category": "personal",
      "pinned": false,
      "badge": "Hosting",
      "tags": [
        "vimexx",
        "hosting",
        "dns",
        "ftp",
        "directadmin"
      ],
      "desc": {
        "nl": "Domeinbeheer, DNS-instellingen, FTP-accounts en DirectAdmin bij Vimexx.",
        "en": "Domain management, DNS records, FTP accounts, and DirectAdmin at Vimexx."
      }
    }
  ]
};
