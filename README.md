<p align="center">
  <img src="brand/logo-3d.webp" alt="The Infosec Tools shield logo in 3D: a solid shield that sways as light sweeps across it, and the same shield inside two orbiting rings" width="560">
</p>

# Infosec Tools

**700 security and engineering tools in one workbench**: IT utilities, CyberChef operations, website reconnaissance and network engineering. 621 tools run entirely in your browser; 79 live checks run from the server.

**Live site: [infosectools.sajinshivdas.online](https://infosectools.sajinshivdas.online)**

![Infosec Tools home page](docs/screenshots/home.webp)

---

## Contents

- [At a glance](#at-a-glance)
- [The homepage](#the-homepage)
- [The four toolkits](#the-four-toolkits)
- [Finding tools](#finding-tools)
- [Running a tool](#running-a-tool)
- [Browser tools and live checks](#browser-tools-and-live-checks)
- [Recipe builder](#recipe-builder)
- [Saved tools](#saved-tools)
- [Submit a tool](#submit-a-tool)
- [Look, themes and mobile](#look-themes-and-mobile)
- [The 3D logo](#the-3d-logo)
- [Keyboard shortcuts](#keyboard-shortcuts)
- [Links you can share](#links-you-can-share)
- [Privacy and security](#privacy-and-security)
- [Fast to load](#fast-to-load)
- [Credits](#credits)

---

## At a glance

| | |
|---|---|
| **Tools** | 700 |
| **Toolkits** | 4: IT, CyberChef, Web and Network |
| **Categories** | 40 |
| **Run in your browser** | 621: your input never leaves the page |
| **Live server checks** | 79: DNS, TLS, HTTP, mail, RDAP, BGP and more |
| **Account needed** | None |
| **Works on** | Desktop and mobile, in dark and light themes |
| **Homepage download** | About 200 KB; tool code loads only when you open a tool |

---

## The homepage

The homepage is built so you can get to a tool, or get an answer, without scrolling.

- **Search as you type.** The big search box lists the six best-matching tools as you type, with their toolkit, category and where they run. Use <kbd>↑</kbd> <kbd>↓</kbd> to pick one and <kbd>Enter</kbd> to open it; with no match, <kbd>Enter</kbd> searches every description and keyword. Popular categories sit just below.

  ![Search results as you type on the homepage](docs/screenshots/home-search.webp)

- **Try it now.** Type anything in the try-it box and see it as Base64, SHA-256, URL-encoded and ROT13 instantly. It all runs in your browser, so nothing you type leaves the page. The arrow next to each result opens the full tool.

  ![Try it now box](docs/screenshots/home-try-it.webp)

- **The numbers.** Tools, toolkits, categories and live checks, in a strip under the try-it box.
- **Four toolkits.** One card per toolkit with its biggest categories and a button to open it.
- **Browse by category.** All 40 categories in one block with a tab per toolkit. Click a tab, or use <kbd>←</kbd> <kbd>→</kbd>, to switch toolkit. Each card shows the category's size, how many tools run in the browser or live, and a ★ when it holds recommended tools.

  ![Browse by category](docs/screenshots/home-categories.webp)

- **How it works.** A six-step guide (Find, Input, Run local, Run live, Chain, Save). Each step links to the places to start.

  ![How it works](docs/screenshots/home-how-it-works.webp)

- **Recommended tools.** Good places to start, collected at the bottom of the page.

---

## The four toolkits

![The four toolkits](docs/screenshots/toolkits.webp)

Every tool belongs to one of four toolkits, and each toolkit is organised into categories. Open a toolkit to see its category cards and its full list of tools, which you can filter by name.

![CyberChef Toolkit page](docs/screenshots/toolkit-cyberchef.webp)

### IT Toolkit: 76 tools, 10 categories

Generators, converters and formatters for everyday developer and sysadmin work.

| Category | Tools | What's in it |
|---|---:|---|
| Crypto | 10 | Tokens, hashes, UUIDs, HMACs, bcrypt, BIP39 phrases and password checks |
| Converter | 20 | Bases, encodings, colours, dates, cases and data formats |
| Web | 14 | URL, HTML and JWT helpers, user-agent parsing, HTTP status codes |
| Images and videos | 3 | QR codes, SVG placeholders and image conversion |
| Development | 14 | Formatters, crontab and regex helpers, chmod, Docker and Git cheats |
| Network | 5 | IPv4 subnets, ranges and MAC addresses, IPv6 ULAs |
| Math | 3 | Expression evaluator, ETA and percentage calculators |
| Measurement | 1 | Benchmarks, chronometers and temperature conversions |
| Text | 5 | Lorem ipsum, diffs, statistics, obfuscation, Unicode |
| Data | 1 | Phone number, IBAN and other validators |

### CyberChef Toolkit: 430 tools, 16 categories

Encode, decode, encrypt, hash and analyse data, and chain it all into recipes.

| Category | Tools | What's in it |
|---|---:|---|
| Data format | 77 | Base64, hex, binary, URL, HTML entities, JSON, CSV, YAML, CBOR and more |
| Encryption / Encoding | 70 | AES, DES/3DES, Blowfish, ChaCha20, Salsa20, RC4, Rabbit, classical ciphers, text encodings |
| Public Key | 19 | Parse X.509 certificates, CSRs, CRLs and keys; RSA and ECDSA sign, verify and encrypt; ASN.1 |
| Arithmetic / Logic | 26 | XOR, bit shifts, sums, means, medians, boolean operations |
| Networking | 34 | Parse IPs, URLs, user agents, packets and TLS handshakes; JA3/JA4 and HASSH fingerprints |
| Language | 4 | Character encodings, Unicode normalisation, text analysis |
| Utils | 50 | Split, join, sort, filter, pad, diff and transform text |
| Date / Time | 9 | Parse, convert and format timestamps across epochs and time zones |
| Extractors | 15 | Pull IPs, emails, URLs, domains, hashes and file paths out of text |
| Compression | 16 | Gzip, Zlib, Deflate, Zip, Tar, LZ4, LZString and more |
| Hashing | 40 | MD, SHA-1/2/3, BLAKE2/3, RIPEMD, CRC family, HMAC, bcrypt, scrypt, Argon2, SSDEEP |
| Code tidy | 19 | Beautify and minify JSON, XML, SQL, CSS and JavaScript |
| Forensics | 8 | File type detection, embedded file extraction, EXIF, ELF and plist parsing |
| Multimedia | 24 | Image edits, QR codes, charts and colour tools |
| Other | 17 | Entropy, Magic auto-detection, BIP39, Enigma and more |
| Flow control | 2 | Comments and jumps for recipes |

### Web Toolkit: 35 live checks, 7 categories

Live intelligence on any public website.

| Category | Checks |
|---|---|
| Infrastructure | IP info, server location, associated hosts, open ports, carbon footprint, server info |
| TLS & Certificates | SSL chain, HSTS, TLS connection, TLS security audit, TLS client compatibility |
| DNS & Domain | DNS records, TXT records, WHOIS, domain info, DNSSEC, DNS server, subdomains |
| HTTP & Security | Cookies, headers, redirect chain, server status, security.txt, firewall detection, HTTP security features |
| Content & SEO | Crawl rules, quality metrics, tech stack, listed pages, linked pages, social tags, archive history, global ranking |
| Email | MX, SPF, DKIM, DMARC and mail server TLS |
| Threat Intelligence | DNS blocklist checks across major reputation lists |

### Network Toolkit: 159 tools, 7 categories

Subnetting, CIDR, IPv6, DNS, DHCP and live network diagnostics.

| Category | Tools | What's in it |
|---|---:|---|
| Subnetting | 5 | IPv4 and IPv6 subnet calculators, VLSM, supernets, subnet planning |
| CIDR | 15 | Masks, ranges, summarisation, splitting, gaps and set operations |
| IP Tools | 19 | Convert, validate, enumerate and generate IPv4 and IPv6 addresses |
| DNS Tools | 34 | Build DNS records, reverse zones, zone files and DNSSEC material |
| DHCP | 20 | Encode DHCPv4 and DHCPv6 options, plan scopes, generate configs |
| Lookups | 43 | Live DNS, HTTP, TLS, network, email and RDAP diagnostics (42 live checks) |
| Reference | 23 | Quick-reference sheets for CIDR, IPv6, special addresses and protocols |

---

## Finding tools

There are several ways to get to a tool:

- **Search from the homepage.** Type in the big search box (try "base64", "subnet", "TLS" or "JWT") and pick a tool from the results as you type. See [The homepage](#the-homepage).
- **Command palette.** Press <kbd>Ctrl</kbd>+<kbd>K</kbd> (or <kbd>/</kbd>) anywhere. It searches tool names, descriptions, keywords, categories and toolkits as you type, highlights the matches, and shows your recently used tools when the box is empty.

  ![Search palette](docs/screenshots/search-palette.webp)

- **Explore.** A sidebar lists every toolkit and its categories with tool counts. Filter by text, sort by relevance or A→Z, show only browser tools or only live checks, and switch between grid and list views. The filters are kept in the address bar, so a filtered view can be bookmarked or shared.

  ![Explore page](docs/screenshots/explore.webp)

- **Browse by category.** The homepage's category block has a tab for each toolkit; every toolkit page also shows all its categories.

---

## Running a tool

Click any tool card to open it in a **side drawer** where it runs straight away. **Open full page** gives the tool its own page with a breadcrumb, which you can bookmark.

![Tool drawer](docs/screenshots/tool-drawer.webp)

Every tool has:

- **Input**: type or paste text. File tools also accept a **dropped file**, or pasted **hex** or **Base64**, which they turn into bytes.
- **Options**: tool settings (output format, key, mode and so on) with sensible defaults.
- **Output**: updates as you type, shows how long the run took, and has **Copy**. Tools that produce files or images show a preview and a **Download** button.
- **Details**: toolkit, category, where it runs (browser or server) and the operation name.
- **Actions**: Save to your shortlist, Copy link, and a list of related tools from the same category.

![Full tool page](docs/screenshots/tool-page.webp)

---

## Browser tools and live checks

Every tool carries a badge that says where it runs:

| Badge | Runs | What it means |
|---|---|---|
| ![Browser](https://img.shields.io/badge/●-Browser-34d399?style=flat-square&labelColor=0b1120) | In your browser | The tool's code runs on your device. Nothing you type or drop is sent anywhere. |
| ![Live](https://img.shields.io/badge/●-Live-fbbf24?style=flat-square&labelColor=0b1120) | On the server | You enter a domain, URL or IP and press **Run check**. The server queries DNS, TLS, HTTP or RDAP and returns the result, which you can copy as text or as JSON. |

![Live check](docs/screenshots/live-check.webp)

Live checks cover DNS records and propagation, resolver timing, SPF, DMARC, DKIM and SPF flattening, DNSSEC, TLS certificate chains, versions, ALPN and OCSP stapling, mail server STARTTLS, security headers, CORS, compression, HSTS, cookies, redirects, RDAP and WHOIS, ASN, BGP prefixes and RPKI, DNS blocklists, certificate-transparency subdomains, IPv6 reachability, open ports, Tranco rank, carbon footprint, page quality, zone-transfer (AXFR) testing, iterative DNS traces and safe HTTP requests (GET, HEAD and OPTIONS only).

---

## Recipe builder

The CyberChef Toolkit has a **recipe builder** (menu: **Recipes**). It chains any of 374 text operations, and each step's output feeds the next. Steps can be reordered, configured or removed; the output updates as you go. Your recipe and input are remembered in your browser.

The example below decodes Base64, applies ROT13 and hashes the result with SHA-256, all in the browser:

![Recipe builder](docs/screenshots/recipe-builder.webp)

---

## Saved tools

Use the bookmark button on any tool to build a personal shortlist. The **Saved** page lists them, and **Copy as Markdown** turns the list into links you can paste into a wiki or chat for your team. The shortlist is stored in your browser only.

![Saved tools](docs/screenshots/saved.webp)

---

## Submit a tool

Know a tool that belongs here? Click **Submit a tool** in the menu or the footer, or **Suggest a tool** on any toolkit or category page (that one pre-selects the category).

![Submit a tool](docs/screenshots/submit-a-tool.webp)

The form asks for:

- **Tool name**, **website or repository URL** and a short **description** (required)
- **Toolkit and category**: pick one, or suggest a new category
- **Sub-category** and **tags** (optional)
- **Your name** and **email** (optional; only used if the reviewer has a question, never published)
- **Notes for the reviewer** (optional)

If the URL is already on the site, the form says so and links to it. After you send it you get a **reference number**. Every submission is reviewed before it is published; approved tools appear in their category as a link to the tool.

---

## Look, themes and mobile

In the dark theme, the large tiles (the numbers, toolkit cards and page banners) are frosted glass lit softly from one corner in their toolkit's colour, while the long lists of tool and category cards are solid, so pages with hundreds of cards stay quick and easy to read. A fine grain on every surface adds depth without clutter, and in the dark themes even the smallest text meets the WCAG 4.5:1 contrast minimum.

Switch between the dark and light theme with the moon/sun button in the top bar. Your choice is remembered.

![Light theme](docs/screenshots/home-light.webp)

![Explore in the light theme](docs/screenshots/explore-light.webp)

Every page works on a phone: the menu folds into a button, tools stack their input and output, and the search palette still opens with the search button.

<p>
  <img src="docs/screenshots/mobile-home.webp" alt="Home page on a phone" width="300">
  &nbsp;
  <img src="docs/screenshots/mobile-tool.webp" alt="JWT parser on a phone" width="300">
</p>

The footer on every page links to the main sections, **Submit a tool** and related sites, and shows the current tool counts.

![Footer](docs/screenshots/footer.webp)

---

## The 3D logo

The shield in the top bar and above the homepage search is the Infosec Tools logo in 3D. The header uses the **forged** version: a solid shield with real thickness that catches a light sweep and tilts towards your pointer. The homepage uses the **orbit** version, with two rings circling the shield.

<p align="center">
  <img src="brand/logo-3d.webp" alt="The forged and orbit 3D logos, animated" width="560">
</p>

It is built with CSS 3D transforms from the original logo artwork: no 3D library, about 6 KB. It pauses when it is off screen and stays still if your device asks for reduced motion.

The files are in [`brand/`](brand/):

| File | What it is |
|---|---|
| [`logo.svg`](brand/logo.svg) | The flat logo (also the site's favicon) |
| [`logo-3d.webp`](brand/logo-3d.webp) | The animation above |
| [`logo3d.js`](brand/logo3d.js) and [`logo3d.css`](brand/logo3d.css) | The 3D logo itself, with three versions: `forged`, `glass` and `orbit` |

To use it in a page, link the stylesheet, define the `--accent`, `--accent-2`, `--accent-3`, `--surface-solid` and `--bg` colours, and mount it into an empty element:

```html
<link rel="stylesheet" href="logo3d.css">
<div id="logo"></div>
<script type="module">
  import { mountLogo3d } from "./logo3d.js";
  mountLogo3d(document.getElementById("logo"), { variant: "forged", size: 220 });
</script>
```

Options: `variant` (`forged`, `glass` or `orbit`), `size` in pixels, `idle: false` to stop the idle motion, and `tilt: false` to stop the pointer tilt.

---

## Keyboard shortcuts

| Keys | Action |
|---|---|
| <kbd>Ctrl</kbd>+<kbd>K</kbd> or <kbd>⌘</kbd>+<kbd>K</kbd> | Open or close the search palette |
| <kbd>/</kbd> | Open the search palette (when you aren't typing in a field) |
| <kbd>↑</kbd> <kbd>↓</kbd> | Move through search results (in the palette and in the homepage search) |
| <kbd>Enter</kbd> | Open the selected result, or the focused tool card |
| <kbd>←</kbd> <kbd>→</kbd> | Switch toolkit in the homepage's category tabs |
| <kbd>Esc</kbd> | Close the palette, the tool drawer or the submit form; clear the homepage search |

---

## Links you can share

Every view has its own address:

| Address | Opens |
|---|---|
| `/#/` | Home page |
| `/#/toolkits` | All four toolkits |
| `/#/toolkits/<toolkit>` | One toolkit, e.g. `/#/toolkits/network-toolkit` |
| `/#/explore` | Explore every tool |
| `/#/explore/<toolkit>/<category>` | One category, e.g. `/#/explore/cyberchef-toolkit/hashing` |
| `/#/explore?q=jwt&mode=live&sort=az` | Explore with a search, a runs-in filter (`browser` or `live`) and A→Z sort |
| `/#/t/<toolkit>/<tool>` | A tool in the side drawer |
| `/#/tool/<toolkit>/<tool>` | A tool on its own page, e.g. `/#/tool/it-toolkit/jwt-parser` |
| `/#/recipe` | Recipe builder |
| `/#/saved` | Your saved tools |
| `/#/contribute` | The Submit a tool form (`?cat=<toolkit>/<category>` pre-selects a category) |

---

## Privacy and security

- **Browser tools stay on your device.** Text, files and images you give a browser tool are processed by JavaScript in the page and are never uploaded.
- **Live checks are guarded.** Every outbound request from a live check goes through an SSRF guard. It refuses private, loopback, link-local, CGNAT, cloud-metadata and reserved addresses, and connects only to the IP address it has checked. HTTP requests are limited to GET, HEAD and OPTIONS. Live checks are rate-limited per visitor.
- **No tracking and no third parties.** The site loads nothing from other domains: fonts, icons and scripts are all served by the site itself, under a strict Content Security Policy.
- **Your data stays in your browser.** Saved tools, recent tools, your recipe and your theme are kept in your browser's local storage.
- **Submissions.** A submission's optional email is used only to ask about that submission and is never published.

---

## Fast to load

- **Small first visit.** The homepage downloads about 200 KB. Everything is compressed, and the code for the 700 tools loads only when you open a tool or the recipe builder, or start heading for one.
- **Quicker repeat visits.** The tool catalog is checked, not downloaded again, when it hasn't changed.
- **Easy on your device.** The moving background pauses after a few seconds without interaction and the 3D logo pauses when off screen. If your device asks for reduced motion, nothing moves.
- **Nothing hidden.** Every section is there when the page loads; nothing waits to be scrolled into view.

---

| Toolkit | Rebuilt from | Tools |
|---|---|---:|
| IT Toolkit | IT-Tools | 76 |
| CyberChef Toolkit | CyberChef | 430 |
| Web Toolkit | Web-Check | 35 |
| Network Toolkit | Networking Toolbox | 159 |

---

## Credits
- Fonts: [Inter](https://rsms.me/inter/) and [JetBrains Mono](https://www.jetbrains.com/lp/mono/), both under the SIL Open Font License 1.1.
- Sister site: [Forensics Atlas](https://forensics.sajinshivdas.online/), which shares the same design.
