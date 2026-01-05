import js from "@eslint/js";
import globals from "globals";
import ts from "typescript-eslint";
import pluginRouter from "@tanstack/eslint-plugin-router";

export default [
  { languageOptions: { globals: globals.browser } },
  js.configs.recommended,
  ...ts.configs.recommended,
  ...pluginRouter.configs["flat/recommended"],
  { ignores: ["dist/", "routeTree.gen.ts"] },
];
