import { createRequire } from "node:module";
import path from "node:path";
import { defineConfig, globalIgnores } from "eslint/config";

// JS-only flat config using plugins bundled with eslint-config-next, avoiding
// eslint-config-next/index.js's unconditional `require("typescript-eslint")`
// which requires the `typescript` package even in pure JS projects.
const require = createRequire(import.meta.url);
const nextCwdEntry = require.resolve("eslint-config-next/core-web-vitals");
const nextRequire = createRequire(nextCwdEntry);
const parserPath = path.join(path.dirname(nextCwdEntry), "parser.js");

const nextPlugin = nextRequire("@next/eslint-plugin-next");
const reactPlugin = nextRequire("eslint-plugin-react");
const reactHooksPlugin = nextRequire("eslint-plugin-react-hooks");
const jsxA11yPlugin = nextRequire("eslint-plugin-jsx-a11y");
const globals = nextRequire("globals");
const babelParser = nextRequire(parserPath);

const eslintConfig = defineConfig([
  {
    name: "next-js-only",
    files: ["**/*.{js,jsx,mjs,cjs}"],
    plugins: {
      react: reactPlugin,
      "react-hooks": reactHooksPlugin,
      "jsx-a11y": jsxA11yPlugin,
      "@next/next": nextPlugin,
    },
    languageOptions: {
      parser: babelParser,
      parserOptions: {
        requireConfigFile: false,
        sourceType: "module",
        allowImportExportEverywhere: true,
        babelOptions: {
          presets: ["next/babel"],
          caller: { supportsTopLevelAwait: true },
        },
      },
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    settings: {
      react: { version: "detect" },
    },
    rules: {
      ...reactPlugin.configs.recommended.rules,
      ...reactHooksPlugin.configs.recommended.rules,
      ...nextPlugin.configs.recommended.rules,
      ...nextPlugin.configs["core-web-vitals"].rules,
      "react/no-unknown-property": "off",
      "react/react-in-jsx-scope": "off",
      "react/prop-types": "off",
      "jsx-a11y/alt-text": [
        "warn",
        { elements: ["img"], img: ["Image"] },
      ],
      "jsx-a11y/aria-props": "warn",
      "jsx-a11y/aria-proptypes": "warn",
      "jsx-a11y/aria-unsupported-elements": "warn",
      "jsx-a11y/role-has-required-aria-props": "warn",
      "jsx-a11y/role-supports-aria-props": "warn",
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "scratch/**",
    "reference-data/**",
  ]),
]);

export default eslintConfig;
