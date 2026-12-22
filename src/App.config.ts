import pkg from "../package.json";

export const configApp = {
  name: "react-techs-logos",
  packageManagers: ['pnpm', 'yarn', 'bun'] as const,
  npm: "https://www.npmjs.com/package/react-techs-logos",
  github: "https://github.com/criar-art/react-techs-logos",
  appVersion: pkg.version,
  reactVersion: pkg.dependencies.react.replace('^', ''),
  stepsInstall: [
    {
      name: 'Install',
      language: 'bash',
      content: `npm install react-techs-logos`,
    },
    {
      name: 'Usage',
      language: 'tsx',
      content: `import ReactTechsLogos from 'react-techs-logos'

// all logos
<ReactTechsLogos />`,
    },
    {
      name: 'Single logo',
      language: 'tsx',
      content: `<ReactTechsLogos name="react" />
<ReactTechsLogos name="react" label="React 19" />`,
    },
    {
      name: 'list',
      language: 'tsx',
      content: `<ReactTechsLogos list={['vue', 'react', 'angular', 'svelte']} />`,
    },
    {
      name: 'hiddenLogos',
      language: 'tsx',
      content: `<ReactTechsLogos hiddenLogos={['android', 'apple', 'windows']} />`,
    },
    {
      name: 'category and search',
      language: 'tsx',
      content: `<ReactTechsLogos category="ai" />
<ReactTechsLogos category={['frontend', 'backend']} search="js" />`,
    },
    {
      name: 'link, mono and size',
      language: 'tsx',
      content: `<ReactTechsLogos list={['react', 'vite', 'vitest']} link mono size="80px" />`,
    },
    {
      name: 'hiddenLabel',
      language: 'tsx',
      content: `<ReactTechsLogos name="react" hiddenLabel />`,
    },
    {
      name: 'raw',
      language: 'tsx',
      content: `<ReactTechsLogos name="react" raw />
<ReactTechsLogos category="brazil" raw />`,
    },
    {
      name: 'Helpers',
      language: 'tsx',
      content: `import { filterTechs, getTech, techCategories } from 'react-techs-logos'

filterTechs({ category: 'brazil', search: 'pay' }) // PicPay
getTech('claude')?.url // https://claude.ai

// Each logo is a separate file, downloaded only when shown:
// <ReactTechsLogos name="claude" /> loads just the Claude logo`,
    },
  ],
}
