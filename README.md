# react-techs-logos

A list with logos company and techs

<img alt="A list with logos company and techs screenshot" width="100%" src="https://raw.githubusercontent.com/criar-art/vue-techs-logos/main/public/screen-vue-techs-logos.png" />

Install
```bash
npm install react-techs-logos
```

## Compatibility

| react-techs-logos | React |
| --- | --- |
| 0.4.x | 18.x / 19.x |
| 0.3.x | 18.x / 19.x |
| ≤ 0.2.x | 17.x / 18.x |

Still on React 17? Install the previous version: `npm install react-techs-logos@0.1.24`.

Development (this repository) requires Node.js `^22.22.3 || ^24.15.0`.

Usage basic
```jsx
import ReactTechsLogos from 'react-techs-logos';

// list all logos
<ReactTechsLogos />

// single icon, with a custom label
<ReactTechsLogos name="javascript" />
<ReactTechsLogos name="javascript" label="JavaScript ES2026" />

// list limited logos
<ReactTechsLogos list={['vue', 'javascript', 'react', 'angular']} />

// list all logos with hiddenLogos
<ReactTechsLogos hiddenLogos={['vue', 'javascript', 'react', 'angular', 'android']} />

// by category, and search by name
<ReactTechsLogos category="ai" />
<ReactTechsLogos category={['frontend', 'backend']} search="js" />

// link to the official website, grayscale until hover, smaller circles
<ReactTechsLogos list={['react', 'vite', 'vitest']} link mono size="80px" />

// Hidden label
<ReactTechsLogos name="javascript" hiddenLabel />

// Raw (only the SVGs)
<ReactTechsLogos name="javascript" raw />
<ReactTechsLogos category="brazil" raw />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `TechName` | – | Render a single logo by tech name (case insensitive) |
| `label` | `string` | tech name | Custom caption for a single logo |
| `list` | `TechName[]` | – | Render only these techs |
| `hiddenLogos` | `TechName[]` | – | Render all techs except these |
| `category` | `TechCategory \| TechCategory[]` | – | Render only these categories |
| `search` | `string` | – | Render only the techs whose name contains this text |
| `link` | `boolean` | `false` | Link each logo to the tech's website (new tab) |
| `mono` | `boolean` | `false` | Grayscale logos, in color on hover |
| `size` | `string` | `"120px"` | Size of each logo circle |
| `raw` | `boolean` | `false` | Render only the SVG icon(s), without wrapper/caption |
| `hiddenLabel` | `boolean` | `false` | Hide the caption (shown as tooltip) |
| `className` | `string` | – | Extra CSS class |

## Categories

Every logo has one category. Use `category` with one id or a list of ids:

| Category | Label | Logos |
| --- | --- | --- |
| `ai` | AI & Data | 25 |
| `language` | Languages | 32 |
| `frontend` | Frontend | 28 |
| `backend` | Backend | 28 |
| `database` | Databases | 11 |
| `devops` | DevOps | 18 |
| `cloud` | Cloud | 9 |
| `tool` | Tools | 37 |
| `mobile` | Mobile & Desktop | 9 |
| `os` | Operating systems | 18 |
| `browser` | Browsers | 8 |
| `social` | Social & Media | 26 |
| `productivity` | Productivity | 12 |
| `games` | Games & 3D | 5 |
| `finance` | Finance | 13 |
| `company` | Companies | 48 |
| `brazil` | Brazil | 11 |

## Bundle size

Only the logos you show are downloaded. Each logo is a separate file (usually 1–5 kB), fetched the first time it appears and reused after that:

```tsx
<!-- downloads only the Claude logo -->
<ReactTechsLogos name="claude" />

<!-- downloads only the 11 Brazilian logos -->
<ReactTechsLogos category="brazil" />
```

Your main bundle gets only the component and the list of names, URLs and categories, never the SVGs. While a logo downloads, an empty box of the same size keeps the layout from moving.

With streaming or prerendering (Next.js App Router, React Router, `renderToPipeableStream`, `prerender`) the server HTML already contains the SVGs. With `renderToString` the circle and caption are rendered on the server and the logo appears in the browser.

## Helpers and types

```ts
import { techs, techCategories, filterTechs, getTech } from 'react-techs-logos';
import type { Tech, TechName, TechCategory } from 'react-techs-logos';

filterTechs({ category: 'brazil', search: 'pay' }); // [{ name: 'PicPay', ... }]
getTech('claude')?.url; // 'https://claude.ai'
techCategories; // [{ id: 'ai', label: 'AI & Data' }, ...]
```

`TechName` lists every logo name, so editors suggest them for `name`, `list` and `hiddenLogos` (any string is still accepted, case insensitive).

## Theming

| CSS variable | Default (light / dark) | Used for |
| --- | --- | --- |
| `--vtl-background-svg` | `#000` / `#fff` | Monochrome parts of the logos |
| `--vtl-background-svg-invert` | `#fff` / `#000` | Details drawn over them |
| `--vtl-background` | translucent | Circle border and hover |
| `--vtl-size` | `120px` | Circle size (set by the `size` prop) |

Dark mode follows `prefers-color-scheme` or a `darkmode` class on `body`.

## Available logos (338)

Use the name in `name`, `list` or `hiddenLogos` (case insensitive):

`acer`, `adidas`, `adobe`, `adyen`, `airbnb`, `aliexpress`, `alpinejs`, `amd`, `amex`, `android`, `androidstudio`, `angular`, `ansible`, `anthropic`, `apache`, `apple`, `appstore`, `archlinux`, `arduino`, `argo`, `astro`, `asus`, `auth0`, `aws`, `azure`, `babel`, `backbone`, `baidu`, `binance`, `biome`, `bitbucket`, `bitcoin`, `blender`, `bluesky`, `bolt`, `booking`, `bootstrap`, `bun`, `burgerking`, `c`, `c#`, `c++`, `capacitor`, `cassandra`, `centos`, `chatgpt`, `chrome`, `circleci`, `cisco`, `claude`, `clerk`, `clojure`, `cloudflare`, `cobol`, `cocacola`, `codepen`, `coinbase`, `copilot`, `css`, `cursor`, `cypress`, `d3`, `dart`, `datadog`, `debian`, `deepin`, `deepseek`, `deezer`, `dell`, `deno`, `digitalocean`, `discord`, `django`, `docker`, `dotnet`, `dribbble`, `drizzle`, `dropbox`, `drupal`, `duckduckgo`, `ebanx`, `eclipse`, `edge`, `elasticsearch`, `electron`, `elementaryos`, `elixir`, `elo`, `ember`, `esbuild`, `eslint`, `ethereum`, `evernote`, `expo`, `express`, `facebook`, `fastapi`, `fastify`, `fedora`, `figma`, `firebase`, `firefox`, `flutter`, `fortran`, `freebsd`, `gatsby`, `gemini`, `git`, `github`, `githubactions`, `githubcopilot`, `gitlab`, `go`, `godot`, `google`, `googlecloud`, `grafana`, `graphql`, `graylog`, `grok`, `gulp`, `haskell`, `hbomax`, `helm`, `heroku`, `homebrew`, `hono`, `hp`, `html`, `htmx`, `hubspot`, `huggingface`, `ibm`, `ifood`, `insomnia`, `instagram`, `intel`, `intellij`, `ionic`, `java`, `javascript`, `jenkins`, `jest`, `jetbrains`, `jira`, `jquery`, `julia`, `jupyter`, `kafka`, `kalilinux`, `karma`, `klarna`, `kotlin`, `kubernets`, `langchain`, `laravel`, `lenovo`, `less`, `lg`, `linkedin`, `linux`, `lit`, `lovable`, `lua`, `macos`, `mailchimp`, `manjaro`, `mariadb`, `markdown`, `mastercard`, `mastodon`, `mcdonalds`, `mercadopago`, `meta`, `microsoft`, `mint`, `mistral`, `mongodb`, `mozilla`, `mui`, `mysql`, `n8n`, `nasa`, `neo4j`, `neovim`, `nestjs`, `netflix`, `netlify`, `next.js`, `nginx`, `nike`, `nixos`, `node`, `notion`, `npm`, `nubank`, `numpy`, `nuxt`, `nvidia`, `nx`, `obsidian`, `ollama`, `openai`, `opensuse`, `opera`, `oracle`, `pagseguro`, `pandas`, `paypal`, `perl`, `perplexity`, `php`, `picpay`, `pinia`, `pinterest`, `pix`, `playstore`, `playwright`, `pnpm`, `postgresql`, `postman`, `preact`, `prettier`, `primevideo`, `prisma`, `prometheus`, `puma`, `pwa`, `python`, `pytorch`, `qualcomm`, `qwen`, `qwik`, `r`, `rabbitmq`, `rails`, `railway`, `raspberry`, `react`, `reddit`, `redhat`, `redis`, `redux`, `remix`, `replit`, `revolut`, `ruby`, `rust`, `safari`, `salesforce`, `samsung`, `sanity`, `sap`, `sass`, `scala`, `sentry`, `shadcn`, `shopee`, `shopify`, `slack`, `slackware`, `snapchat`, `snapdragon`, `solid`, `sony`, `soundcloud`, `spacex`, `spotify`, `springboot`, `sqlite`, `stackoverflow`, `starbucks`, `steam`, `storybook`, `strapi`, `stripe`, `stylus`, `supabase`, `svelte`, `swagger`, `swift`, `tailwind`, `tanstack`, `tauri`, `teams`, `telegram`, `tensorflow`, `terraform`, `tesla`, `threads`, `threejs`, `tiktok`, `tomcat`, `tor`, `totvs`, `trello`, `trpc`, `tumblr`, `turbo`, `twilio`, `twitch`, `typescript`, `uber`, `ubuntu`, `unity`, `unreal`, `utorrent`, `v0`, `vercel`, `vim`, `visa`, `visualcode`, `vite`, `vitest`, `vivo`, `vk`, `vtex`, `vue`, `vulkan`, `webassembly`, `webpack`, `webstorm`, `whatsapp`, `windows`, `windsurf`, `wise`, `wix`, `wordpress`, `x`, `xcode`, `yandex`, `yarn`, `youtube`, `zapier`, `zara`, `zed`, `zig`, `zoom`
