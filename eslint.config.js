import typescriptParser from "@typescript-eslint/parser";
import typescriptPlugin from "@typescript-eslint/eslint-plugin";
import importPlugin from "eslint-plugin-import";
import prettierPlugin from "eslint-plugin-prettier";
import prettierConfig from "eslint-config-prettier";
import { FlatCompat } from "@eslint/eslintrc";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

export default [
  // 1. Ignore build artifacts
  {
    ignores: ["node_modules/", "dist/", "build/"],
  },
  
  // 2. Global TypeScript Configuration
  {
    files: ["src/**/*.ts"],
    languageOptions: {
      parser: typescriptParser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        project: "./tsconfig.json",
        tsconfigRootDir: __dirname,
      },
    },
    plugins: {
      "@typescript-eslint": typescriptPlugin,
      "import": importPlugin,
      "prettier": prettierPlugin,
    },
    settings: {
      "import/parsers": {
        // This is the CRITICAL line that stops the "interface" error
        "@typescript-eslint/parser": [".ts", ".tsx"],
      },
      "import/resolver": {
        "typescript": {
          "alwaysTryTypes": true,
          "project": "./tsconfig.json",
        },
        "node": true,
      },
    },
    rules: {
      ...typescriptPlugin.configs.recommended.rules,
      ...prettierConfig.rules,
      "prettier/prettier": "error",

      "import/no-restricted-paths": [
        "error",
        {
          zones: [
            {
              // core cannot touch infrastructure
              target: "./src/core",
              from: "./src/infrastructure",
              message: "🚫 Architecture Violation: Core cannot depend on Infrastructure adapters.",
            },
            {
              // entities must remain pure
              target: "./src/core/entities",
              from: ["./src/core/services", "./src/core/ports"],
              message: "🚫 Architecture Violation: Entities must remain pure.",
            },
          ],
        },
      ],
    },
  },
];