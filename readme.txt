=== Page Builder Sandwich ===
Contributors: zinndigital
Plugin URI: https://zinndigital.com/wordpress-plugins/page-builder-sandwich
Author: Neil Lock — CEO, Zinn Digital® Ltd
Author URI: https://zinndigital.com
Tags: page builder, website builder, blocks, landing page, ai
Requires at least: 6.8
Tested up to: 7.1
Requires PHP: 8.2
Stable tag: 6.37.22
License: GPL-2.0-or-later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Visual page builder for the block editor, with 44 free blocks, website kits, AI writing on your own key and clean, fast HTML.

== Description ==

Page Builder Sandwich is a visual page builder for the WordPress block editor: build pages section by section from 44 blocks and ready-made website kits, with clean HTML and no builder wrappers. Work in the block editor or in Sandwich Studio, its full-screen editor; each page loads only the styles it uses.

= Free features =

* **44 free blocks:** layout, content (accordion, tabs, steps, modal), marketing (call to action, testimonial, a Form block for Contact Form 7, WPForms or Fluent Forms), media (map, booking calendar, QR code) and site blocks, including a navigation menu with an adjustable mobile menu.
* **Sandwich Studio:** a full-screen editor with a command palette and an accessibility checker.
* **Website kits and section patterns** to start a page or a whole site.
* **Site design:** global styles synced with `theme.json`.
* **Footprint-free front end:** short neutral class names (`zd` by default), no generator tags, only the styles each page uses.
* **AI writing with your own key:** write and rewrite text, a section from a sentence, SEO titles and descriptions, and image alt text, with OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek, OpenRouter or a model you run yourself (Settings → AI providers).
* **SEO plugins see the real page:** Yoast SEO, Rank Math, SEOPress and All in One SEO analyse the page as visitors see it.
* **Import and export** of templates, patterns, site design and settings (also `wp pbsw export` / `wp pbsw import`).
* **Older pages** convert to blocks in the background, with a backup and undo per page.

Every free feature works without an account or a licence.

= Page Builder Sandwich Pro =

Pro is a separate plugin, sold at https://pagebuildersandwich.com/pricing/. It adds:

* **AI-ready: connect Claude, ChatGPT, Cursor and other AI apps (Pro)**, so the AI app you already use can build and edit pages, sections and blocks on your site.
* **An AI assistant** that edits the page with real blocks (one click undoes it), a website from a description, designs from a screenshot or link, images, a CSS helper and accessibility fixes.
* **Pro blocks and navigation:** mega menus, menu icons and badges, and a header that sticks, shrinks or hides on scroll.
* **Cloud library, roles and client mode,** a maintenance page, and find and replace across all pages with undo.
* **Performance and SEO:** a performance score with one-click image fixes, schema markup without duplicates, and site health and clean-up.
* **Agency:** white label, client review and templates shared across a multisite network.

== External services ==

= Zinn Digital® kit and cloud library =

Off by default: nothing is contacted until an administrator presses "Switch on the kit library" under Templates & kits (it can be switched off). Once on, opening the screen or importing a kit requests `https://api.zinndigital.com/v1/pbs-library/kits/` with the site's language and the plugin name; the site address, version and content are not sent. Pro, only when a design is saved, inserted or managed: `/v1/pbs-library/sessions`, `/v1/pbs-library/team-sessions`, `/v1/pbs-library/items/`, `/v1/pbs-library/images/`, `/v1/pbs-library/account`, `/v1/pbs-library/teams/` (same host), sending the design, its resized images, its name and the site address; the licence key is never sent. With your own R2/S3 bucket nothing is sent to Zinn Digital®. Terms: https://zinndigital.com/legal/terms · Privacy policy: https://zinndigital.com/legal/privacy

The plugin bundles the Freemius SDK, which handles licences and updates for the Pro edition and, only if you agree, product usage data.

Nothing is sent until you opt in on the screen shown after activation, or activate a licence; then the SDK sends your site's URL, WordPress, PHP and plugin versions, language, and the administrator's name and email address to Freemius, and checks it periodically for licence status and updates. Before connecting it requests `https://api.freemius.com/v1/ping.json` to check the service is reachable, sending nothing about your site. You can opt out at any time from the plugin's Account page.

* Service: https://freemius.com
* Terms: https://freemius.com/terms/
* Privacy policy: https://freemius.com/privacy/

Google Fonts are hosted on your own site. Only when an administrator adds a font (in wp-admin or with `wp pbsw fonts download`) does the plugin download its stylesheet from `https://fonts.googleapis.com` and its files from `https://fonts.gstatic.com`, sending nothing about your site or visitors. Visitors load the fonts from your site; Google is never contacted when a page is viewed.

* Service: https://fonts.google.com
* Terms: https://developers.google.com/terms
* Privacy policy: https://policies.google.com/privacy

Background videos from YouTube or Vimeo, set on a section in Page Builder Sandwich 5.x. The section shows a poster stored on your site and a "Play background video" button; nothing is loaded from YouTube or Vimeo until a visitor presses it. Then their browser loads the player from `https://www.youtube-nocookie.com` or `https://player.vimeo.com` ("do not track" on), which receives what any embed does (IP address, browser details, video ID); nothing else is sent.

* YouTube terms: https://www.youtube.com/t/terms
* YouTube (Google) privacy policy: https://policies.google.com/privacy
* Vimeo terms: https://vimeo.com/terms
* Vimeo privacy policy: https://vimeo.com/privacy

Map block. The map comes from OpenStreetMap (no key or account). The page shows only a notice, a "Show the map" button and a link; when a visitor presses the button, their browser loads `https://www.openstreetmap.org/export/embed.html` with the author's coordinates, sending what any embedded map does (IP address, browser details).

* Service: https://www.openstreetmap.org
* Terms: https://osmfoundation.org/wiki/Terms_of_Use
* Privacy policy: https://osmfoundation.org/wiki/Privacy_Policy

Maps saved with Page Builder Sandwich 5.x (new maps use OpenStreetMap) use Google's keyless map embed. The page shows a notice and a "Show map" button; only when a visitor presses it does their browser load `https://maps.google.com/maps` with the map's saved location, zoom and the page language, sending what any embedded map does (IP address, browser details and the address of the page). Pages without such a map never contact Google.

* Service: https://www.google.com/maps
* Terms: https://policies.google.com/terms
* Google Maps terms: https://www.google.com/intl/en/help/terms_maps/
* Privacy policy: https://policies.google.com/privacy

Booking calendar block (Calendly or Cal.com). The page shows a notice, a button and a link; only when a visitor presses the button does their browser load the author's booking page from `https://calendly.com` or `https://cal.com`, and they book directly with that service.

* Calendly terms: https://calendly.com/legal/customer-terms-conditions
* Calendly privacy policy: https://calendly.com/legal/privacy-notice
* Cal.com terms: https://cal.com/terms
* Cal.com privacy policy: https://cal.com/privacy

WhatsApp chat button and contact buttons. These are plain links to `https://wa.me/` with the number the author entered (and an optional message). Nothing is loaded from WhatsApp until a visitor presses one; WhatsApp then opens in the visitor's app or browser.

* WhatsApp terms: https://www.whatsapp.com/legal/terms-of-service
* WhatsApp privacy policy: https://www.whatsapp.com/legal/privacy-policy

Code and QR code blocks use no external service: highlight.js 11.12.0 (BSD-3-Clause) and qrcode-generator 2.0.4 (MIT) are bundled and served from your own site.

Importing an export file made by this plugin on another site. An image the file links to on another site is copied into your media library by WordPress's own `media_sideload_image()`: your site downloads that one image from the address in the file, which is usually the site the export came from. Nothing else is sent, and an import that links no outside images makes no request.

AI features use the provider you choose, with your own API key. Nothing is sent until you add a key under Settings → AI providers and use an AI feature; then the text the feature needs (for example, the content being written or translated) and your key go to that one provider only. Keys are stored encrypted in your database and are never sent to Zinn Digital®. The "Save and test" button sends one short test request to the provider.

* OpenAI: https://api.openai.com/v1 (terms: https://openai.com/policies/services-agreement/, privacy policy: https://openai.com/policies/privacy-policy/)
* Anthropic (Claude): https://api.anthropic.com/v1 (terms: https://www.anthropic.com/legal/commercial-terms, privacy policy: https://www.anthropic.com/legal/privacy)
* Google Gemini: https://generativelanguage.googleapis.com/v1beta (terms: https://ai.google.dev/gemini-api/terms, privacy policy: https://policies.google.com/privacy)
* Mistral AI: https://api.mistral.ai/v1 (terms: https://legal.mistral.ai/terms/commercial-terms-of-service/, privacy policy: https://legal.mistral.ai/terms/privacy-policy/)
* DeepSeek: https://api.deepseek.com (terms: https://cdn.deepseek.com/policies/en-US/deepseek-open-platform-terms-of-service.html, privacy policy: https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html)
* OpenRouter: https://openrouter.ai/api/v1 (terms: https://openrouter.ai/terms, privacy policy: https://openrouter.ai/privacy)
* A service you run yourself (any OpenAI-compatible address you enter): only that address is contacted.

Images and pages sent to AI (only when you use these features). Writing alt text sends that image (resized) to your AI provider.

Recommended models list (off until ticked). The daily check under Settings → AI providers requests the signed list from https://api.zinndigital.com/v1/ai-model-catalogue, sending no key, site address or content. Connecting to Zinn® credits does not turn it on (in Pro it does).

* Service: https://zinndigital.com
* Terms: https://zinndigital.com/legal/terms
* Privacy policy: https://zinndigital.com/legal/privacy

= Help and support from Zinn Digital® (off until you use it) =

The plugin's Get help screen can send a support request to Zinn Digital®, the plugin's developer. Nothing is sent until you connect the site or send a request yourself.

* Connecting the site (Get help → Connect) calls `https://api.zinndigital.com/v1/plugin-support/connections` with the email address and name you type, the plugin's name and version, this site's address and title, the WordPress and PHP versions and your language. The answer is a connection token, stored encrypted in your database. The screen checks it with `/v1/plugin-support/connection`; Disconnect deletes it there and here.
* Sending a request calls `https://api.zinndigital.com/v1/plugin-support/tickets` with what you type (subject, message, your name), the plugin's name, your language, and your licence's plan and ids. Only if you tick "Include site details" does it add the site details the screen shows you before sending (site address, WordPress, PHP, theme and plugin versions, a few server settings and the last lines of the PHP error log).

== External services (Pro edition) ==

These services are used only by the Pro edition. Its code is not part of the free plugin from WordPress.org, so the free plugin never contacts them.

= AI apps you connect (Pro) =

Only when an AI app such as Claude or ChatGPT starts connecting to the site does the site fetch that app's public OAuth client metadata from the address the app gives (Claude and ChatGPT each publish one, for example `https://chatgpt.com/oauth/client.json`). No site content is sent. Anthropic's and OpenAI's terms and privacy policies are listed under the AI features above.

= Zinn Digital® hosting-customer discount (only on sites Zinn Digital® hosts) =

On a site hosted by Zinn Digital®, administrators see a card offering a personal Pro discount code. Only when an administrator presses its button does the site send one request to `https://api.zinndigital.com/v1/wp/pro-discount/<site id>`, with the plugin's slug, the word `issue` and the administrator's language, signed with the site's own key. It reuses only the host and site id of the address the platform writes into wp-config.php (ending `/v1/wp/plugin-update/<site id>`) and sends nothing there. No other site shows the card. The answer is the code and a Freemius checkout link, which the browser then opens. Terms: https://zinndigital.com/legal/terms · Privacy policy: https://zinndigital.com/legal/privacy

Figma import (Pro): only when an administrator connects their own Figma personal access token (stored encrypted) and imports a frame, the site calls https://api.figma.com/v1 (me, files/<file>/nodes, files/<file>/images, images/<file>) with that token and downloads the frame's images into the media library from the addresses Figma's API returns (Figma hosts them, for example on `s3.us-west-2.amazonaws.com`). Nothing is sent to Zinn Digital®.

* Service: https://www.figma.com
* Terms: https://www.figma.com/legal/tos/
* Privacy policy: https://www.figma.com/legal/privacy/

Crypto prices block (Pro). Your site, never your visitors, asks CoinGecko's public API (no key) for the coins and currency the block shows: `https://api.coingecko.com/api/v3/simple/price` and `https://api.coingecko.com/api/v3/coins/<coin>/market_chart`. Answers are kept on your site and refreshed in the background while pages with the block are visited; nothing about visitors is sent.

* Service: https://www.coingecko.com
* Terms: https://www.coingecko.com/en/terms
* Privacy policy: https://www.coingecko.com/en/privacy

Reviews block (Pro, only if you set it up under Appearance → Site design → Reviews).

* Google Places API (New): Google's terms forbid storing its reviews, so when a visitor views a page whose Reviews block shows Google, their browser asks your site, which requests `https://places.googleapis.com/v1/places/<your place ID>` with your own API key (sent in a header). Each such view is one request on your key, billed by Google, sending the place ID, your key and the site language; nothing about the visitor. The plugin stores only the place ID. Terms: https://cloud.google.com/maps-platform/terms and https://cloud.google.com/maps-platform/terms/maps-service-terms, privacy policy: https://policies.google.com/privacy

Age gate and responsible gambling notice (Pro). Both use the visitor's country when your host or CDN puts it in the request (for example Cloudflare's `CF-IPCountry` header); the plugin never looks a country up or sends anything to learn it. The age gate remembers the visitor's answer in a cookie on your own site. The notice can link to a national help service (for example GambleAware in the UK), chosen by the visitor's country and your site's language; those are links only, opened by the visitor.

Adobe Fonts (Pro, off unless you connect it). If you enter an Adobe Fonts kit id under Appearance → Site design → Custom fonts, the plugin requests `https://typekit.com/api/v1/json/kits/<kit id>/published` once when you save it, to read the kit's font names (the request carries only the kit id). From then on your pages, and the editor, load the kit's stylesheet from `https://use.typekit.net/<kit id>.css`, and your visitors' browsers download the fonts from Adobe. Remove the kit id to stop it.

* Service: https://fonts.adobe.com
* Terms: https://www.adobe.com/legal/terms.html
* Privacy policy: https://www.adobe.com/privacy/policy.html

YouTube and Vimeo videos in the video playlist and video gallery blocks (Pro). Each video shows as a poster stored on your site and a play button; nothing is requested from YouTube or Vimeo until a visitor presses play. Then that video's player loads from `https://www.youtube-nocookie.com`, or `https://player.vimeo.com` with "do not track" set, sending what any embed sends (IP address, browser details, video ID). Posters are fetched once, when an author saves the post (never on a page view): from `https://i.ytimg.com` for YouTube; for Vimeo the address is read from `https://vimeo.com/api/oembed.json` and the image downloaded from `https://i.vimeocdn.com`. Those requests carry only the video ID. A video given a poster from the media library is never fetched.

Terms and privacy policies: as for background videos above.

Newsletter signups (Pro, only if you set one up). A Newsletter signup block, or an older newsletter form, sends only the email address a visitor types, from your server to the service chosen for that form, and only when the visitor ticks the consent box and presses the button: Mailchimp (`https://<data centre>.api.mailchimp.com/3.0/`, with the API key you saved) or AWeber (`https://www.aweber.com/scripts/addlead.pl`, which also receives your site's address as the page to return the visitor to). MailPoet runs inside your own site and sends nothing elsewhere.

* Mailchimp: terms https://mailchimp.com/legal/terms/, privacy policy https://www.intuit.com/privacy/statement/
* AWeber: terms https://www.aweber.com/service-agreement.htm, privacy policy https://www.aweber.com/privacy.htm

Share buttons (Pro). The Share bar and Click to share quote blocks are plain links that open the chosen network's own share page (Facebook, X, LinkedIn, WhatsApp, Telegram, Reddit, Pinterest, Bluesky or Threads) with the page's address and title filled in. Nothing is loaded from those networks when a page is viewed; the network is contacted only if a visitor clicks the link, and then by the visitor's browser, under that network's terms and privacy policy.

Forms (Pro). A submission goes only where that form's settings say, sent from your server: your site's mail, your database, an https webhook you enter (the fields as JSON), or one mailing list. For a list, the visitor's email (and name) is sent with the API key you saved, stored encrypted and never sent to Zinn Digital®, to Mailchimp (`https://<dc>.api.mailchimp.com`), Brevo (`https://api.brevo.com`), MailerLite (`https://connect.mailerlite.com`), Kit (`https://api.kit.com`) or ActiveCampaign (`https://<account>.api-us1.com`). Terms and privacy: https://mailchimp.com/legal/, https://www.brevo.com/legal/, https://www.mailerlite.com/legal/, https://kit.com/terms, https://www.activecampaign.com/legal/.

Conversion tracking (Pro, only with an ID entered). Visitors' browsers load Google Analytics 4 or Tag Manager (`https://www.googletagmanager.com`) and the Meta Pixel (`https://connect.facebook.net`), sending page views and your conversions; with the cookie banner on, only after the visitor agrees. Terms and privacy: https://policies.google.com/privacy, https://www.facebook.com/privacy/policy/.

Designs from a screenshot or a website address: a screenshot is sent to your AI provider; a website address is fetched once from your site and only its text outline (headings, paragraphs, list items, button labels; never images or code) is sent to your AI provider.

== Installation ==

1. In wp-admin go to Plugins → Add New, search for "Page Builder Sandwich", then Install and Activate. Or upload the `page-builder-sandwich-by-zinn-digital` folder to the plugins folder.
2. Open **Page Builder Sandwich** in the admin menu to set the class prefix.
3. Edit any page and add a section, or start from a website kit under Templates & kits.

== Frequently Asked Questions ==

= Is it free? =

Yes. Every feature listed under Free features works without an account or a licence. Page Builder Sandwich Pro is a separate paid plugin for the extra features listed above.

= Does the free plugin use AI? =

Yes, inside the builder, with your own AI provider key: writing, a section from a sentence, SEO titles and descriptions, and alt text. Connecting an AI app such as Claude, ChatGPT or Cursor to your site is part of Pro.

= Why is the class prefix `zd`? =

It is short and says nothing about which plugin produced the markup. You can change it to any 1 to 8 lowercase letters or digits that start with a letter.

= Where do the front-end styles come from? =

From a copy in your uploads folder, written when the plugin is activated, updated, or its prefix is changed.

= Can I use an AI model on localhost or my own network? =

Private and local addresses are refused by default; to allow one, add `define( 'PBSW_ALLOW_PRIVATE_AI_URL', true );` to `wp-config.php`.

= Which icon sets are bundled? =

Font Awesome Free (CC BY 4.0), Lucide (ISC), Material Symbols (Apache 2.0) and Phosphor (MIT), as inline SVG; licences in `assets/icons/licenses/`.

= Where is the source code for the built scripts? =

The admin and editor scripts are built from the readable sources in `src/` with `@wordpress/scripts`; `package.json` and `package-lock.json` ship in the plugin folder. Run there:

`npm ci && npm run build`

The same source and build tools are public at https://github.com/Zinn-Digital/page-builder-sandwich

== Changelog ==

= 6.37.22 =
* Legacy maps and background videos load only when a visitor clicks "Show map" or "Play background video".
* Legacy custom CSS is read-only and sanitised.
* The AI app connection moved to Pro; the in-builder AI with your own key stays free.

= 6.37.21 =
* Dependency security update (Renovate).

= 6.37.20 =
* Dependency security update (Renovate).

= 6.37.19 =
* Dependency security update (Renovate).

= 6.37.18 =
* Readme tightened to the directory word limit, the kits notice names Zinn Digital® correctly in every language, and the developer hook reference documents pbs_enqueue_scripts.

= 6.37.17 =
* Dependency security update (Renovate).

= 6.37.16 =
* Release build fixes: a form plugin's script moved off a block template is escaped where it is printed, and the WordPress coding standards pass on every file.

= 6.37.15 =
* An AI provider key saved by an older version is re-sealed from the admin screens only, never during a visitor's request; small admin screen fixes.

= 6.37.14 =
* WordPress.org review fixes and a shared admin kit update (diagnostics and promotions panels).

= 6.37.13 =
* WordPress.org review fixes: page styles and unfiltered HTML are only saved for users allowed to post them, old pages are converted in the background as the user who asked and wait for an administrator when they need one, stored AI keys are sealed with a random key for each site, the WordPress.org version no longer carries the AI connector sign-in or any Pro code, and the Tajik and Somali translations are corrected.

= 6.37.12 =
* WP-CLI commands now use the plugin's four-letter prefix: `wp pbsw export`, `wp pbsw import`, `wp pbsw migrate` (Pro: `wp pbsw replace`, `wp pbsw importers`).
* Dependency security update (Renovate).

The full history of every release is in changelog.txt, in the plugin's folder.
