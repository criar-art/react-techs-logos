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

// single icon
<ReactTechsLogos name="javascript" />

// list limited logos
<ReactTechsLogos list={['vue','javascript', 'react', 'angular']} />

// list all logos with hiddenLogos
<ReactTechsLogos hiddenLogos={['vue','javascript', 'react', 'angular', 'android']} />

// Hidden label
<ReactTechsLogos name="javascript" hiddenLabel />
<ReactTechsLogos hiddenLabel />

// Raw
<ReactTechsLogos name="javascript" raw />
<ReactTechsLogos raw/>

// Size and custom class (single logo)
<ReactTechsLogos name="react" size="64px" className="my-logo" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | – | Render a single logo by tech name |
| `list` | `string[]` | – | Render only these techs |
| `hiddenLogos` | `string[]` | – | Render all techs except these |
| `raw` | `boolean` | `false` | Render only the SVG icon(s), without wrapper/caption |
| `hiddenLabel` | `boolean` | `false` | Hide the caption (shown as tooltip) |
| `size` | `string` | `"100px"` | Width of a single logo |
| `className` | `string` | – | Extra CSS class |

## Available logos (218)

Use the name in `name`, `list` or `hiddenLogos` (case insensitive):

`amd`, `android`, `androidstudio`, `angular`, `ansible`, `anthropic`, `apache`, `apple`, `appstore`, `archlinux`, `arduino`, `astro`, `aws`, `azure`, `backbone`, `baidu`, `biome`, `bitbucket`, `blender`, `bluesky`, `bootstrap`, `bun`, `c#`, `c++`, `capacitor`, `centos`, `chatgpt`, `chrome`, `circleci`, `cisco`, `claude`, `cloudflare`, `cobol`, `codepen`, `copilot`, `css`, `cursor`, `cypress`, `d3`, `dart`, `debian`, `deepin`, `deepseek`, `deezer`, `deno`, `digitalocean`, `discord`, `django`, `docker`, `dribbble`, `dropbox`, `drupal`, `duckduckgo`, `eclipse`, `edge`, `electron`, `elementaryos`, `elixir`, `elo`, `ember`, `eslint`, `evernote`, `expo`, `express`, `facebook`, `fastapi`, `fedora`, `figma`, `firebase`, `firefox`, `flutter`, `fortran`, `gemini`, `git`, `github`, `githubactions`, `githubcopilot`, `gitlab`, `go`, `godot`, `google`, `googlecloud`, `grafana`, `graphql`, `graylog`, `gulp`, `hbomax`, `hp`, `html`, `htmx`, `huggingface`, `ibm`, `instagram`, `intellij`, `ionic`, `java`, `javascript`, `jenkins`, `jest`, `jetbrains`, `jira`, `kalilinux`, `karma`, `kotlin`, `kubernets`, `laravel`, `less`, `linkedin`, `linux`, `lua`, `macos`, `manjaro`, `mariadb`, `mastodon`, `meta`, `microsoft`, `mint`, `mistral`, `mongodb`, `mozilla`, `mysql`, `neovim`, `nestjs`, `netflix`, `netlify`, `next.js`, `nginx`, `node`, `notion`, `npm`, `nuxt`, `nvidia`, `nx`, `ollama`, `openai`, `opensuse`, `opera`, `oracle`, `pandas`, `perplexity`, `php`, `pinia`, `pinterest`, `playstore`, `playwright`, `pnpm`, `postgresql`, `postman`, `prettier`, `primevideo`, `prisma`, `pwa`, `python`, `qwik`, `raspberry`, `react`, `reddit`, `redhat`, `redis`, `redux`, `ruby`, `rust`, `safari`, `sass`, `sentry`, `shopify`, `slack`, `slackware`, `snapdragon`, `solid`, `soundcloud`, `spacex`, `spotify`, `springboot`, `stackoverflow`, `steam`, `storybook`, `stripe`, `stylus`, `supabase`, `svelte`, `swift`, `tailwind`, `tauri`, `teams`, `telegram`, `tensorflow`, `terraform`, `threads`, `threejs`, `tiktok`, `tomcat`, `tor`, `trello`, `tumblr`, `turbo`, `twitch`, `typescript`, `ubuntu`, `unity`, `unreal`, `utorrent`, `vercel`, `visualcode`, `vite`, `vitest`, `vk`, `vue`, `webpack`, `whatsapp`, `windows`, `wordpress`, `x`, `xcode`, `yandex`, `yarn`, `youtube`, `zig`
