# react-techs-logos

A list with logos company and techs

<img alt="A list with logos company and techs screenshot" width="100%" src="https://raw.githubusercontent.com/criar-art/vue-techs-logos/main/public/screen-vue-techs-logos.png" />

Install
```bash
npm install --save react-techs-logos
```

## Compatibility

| react-techs-logos | React |
| --- | --- |
| 0.3.x | 18.x / 19.x |
| ≤ 0.2.x | 17.x / 18.x |

Still on React 17? Install the previous version: `npm install react-techs-logos@0.1.24`.

Usage basic
```jsx
import ReactTechsLogs from 'react-techs-logos';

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
```
