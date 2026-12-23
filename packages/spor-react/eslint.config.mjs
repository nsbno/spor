import config from "@vygruppen/eslint-config";

const allIconsMessage =
  'This bundles every icon into all apps using Spor. Import the icons you need by name from "@vygruppen/spor-icon-react".';

/** @type {import("eslint").Linter.Config[]} */
export default [
  ...config,
  {
    files: ["src/**/*.{ts,tsx}"],
    // The public "@vygruppen/spor-react/icons" entry point, built as a file of its own
    ignores: ["src/icons/index.tsx"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              regex: String.raw`^(@|(\.\./)+|@vygruppen/spor-react)/?icons(/index)?$`,
              message: allIconsMessage,
            },
          ],
        },
      ],
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "ImportDeclaration[source.value='@vygruppen/spor-icon-react'] > ImportNamespaceSpecifier",
          message: allIconsMessage,
        },
        {
          selector:
            "ExportAllDeclaration[source.value='@vygruppen/spor-icon-react']",
          message: allIconsMessage,
        },
      ],
    },
  },
  {
    ignores: ["./dist/*"],
  },
];
