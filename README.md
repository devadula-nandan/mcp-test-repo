# Carbon Design System Playground

A multi-framework, multi-version testbench and playground for the [IBM Carbon Design System](https://carbondesignsystem.com/).

This repository contains clean, minimal starter templates for comparing **Carbon v11** and **Carbon v12** across **React**, **Web Components**, **Plain HTML (Carbon Element Styles)**, and **Angular**.

---

## Framework & Port Matrix

Every template comes with an on-page **Carbon Select switcher** allowing you to jump between running versions and frameworks:

| Version | Framework / Flavor | Library / Package | Port | Local URL |
| :--- | :--- | :--- | :---: | :--- |
| **v11** | React | `@carbon/react` v1.122 | `5171` | [http://localhost:5171](http://localhost:5171) |
| **v11** | Web Components | `@carbon/web-components` v2.69 | `5172` | [http://localhost:5172](http://localhost:5172) |
| **v11** | Plain HTML | `@carbon/element-styles` v0.4 | `5173` | [http://localhost:5173](http://localhost:5173) |
| **v12** | React | `@carbon/react` v2.0.0-beta.0 | `5181` | [http://localhost:5181](http://localhost:5181) |
| **v12** | Web Components | `@carbon/web-components` v3.0.0-beta.0 | `5182` | [http://localhost:5182](http://localhost:5182) |
| **v12** | Angular | `@carbon/angular` v1.0.0-beta.0 | `5183` | [http://localhost:5183](http://localhost:5183) |

---

## Quick Start

### 1. Install Dependencies

Install dependencies for all workspace packages:

```bash
# v11 Packages
npm --prefix v11/carbon-react install
npm --prefix v11/carbon-wc install
npm --prefix v11/carbon-html install

# v12 Packages
npm --prefix v12/carbon-react install
npm --prefix v12/carbon-wc install
npm --prefix v12/carbon-angular install
```

### 2. Run Development Servers

Run all 6 applications sequentially with a single command:

```bash
npm run dev
```

Or run by version workspace:

```bash
# Start all Carbon v11 apps (ports 5171, 5172, 5173)
npm run dev:v11

# Start all Carbon v12 apps (ports 5181, 5182, 5183)
npm run dev:v12
```

---

## Project Structure

```text
.
├── package.json                    # Root scripts orchestrator
├── scripts/
│   └── dev.js                      # Multi-app sequential dev supervisor
├── v11/                            # Carbon v11 Workspace
│   ├── package.json
│   ├── carbon-html/                # Plain HTML + @carbon/element-styles
│   │   ├── index.html
│   │   ├── package.json
│   │   └── styles.scss
│   ├── carbon-react/               # React 18 + @carbon/react v1
│   │   ├── index.html
│   │   ├── package.json
│   │   ├── vite.config.js
│   │   └── src/
│   │       ├── App.jsx
│   │       ├── main.jsx
│   │       └── styles.scss
│   └── carbon-wc/                  # Web Components + @carbon/web-components v2
│       ├── index.html
│       ├── package.json
│       └── src/
│           ├── main.js
│           └── styles.scss
└── v12/                            # Carbon v12 Workspace
    ├── package.json
    ├── carbon-angular/             # Angular 21 + @carbon/angular v1-beta
    │   ├── angular.json
    │   ├── package.json
    │   ├── tsconfig.json
    │   └── src/
    │       ├── app.ts
    │       ├── index.html
    │       ├── main.ts
    │       └── styles.scss
    ├── carbon-react/               # React 19 + @carbon/react v2-beta
    │   ├── index.html
    │   ├── package.json
    │   ├── vite.config.js
    │   └── src/
    │       ├── App.jsx
    │       ├── main.jsx
    │       └── styles.scss
    └── carbon-wc/                  # Web Components + @carbon/web-components v3-beta
        ├── index.html
        ├── package.json
        └── src/
            ├── main.js
            └── styles.scss
```

---

## Carbon Element Styles Example

The `v11/carbon-html` template demonstrates how to style semantic native HTML using `@carbon/element-styles`:

```scss
// v11/carbon-html/styles.scss
@use "@carbon/styles/scss/theme";
@use "@carbon/element-styles/scss/elements/body";
@use "@carbon/element-styles/scss/elements/label";
@use "@carbon/element-styles/scss/elements/select";
@use "@carbon/element-styles/scss/elements/button";

:root {
  @include theme.theme;
}

@include body.styles;
@include label.styles;
@include select.styles;

@include button.styles((
  kind: "primary",
));
```

```html
<!-- v11/carbon-html/index.html -->
<label>
  Switch Example
  <select id="example-switcher">
    <option value="http://localhost:5171">v11 React (port 5171)</option>
    <!-- ... -->
  </select>
</label>

<button type="button">Button</button>
```

---

## License

Apache-2.0
