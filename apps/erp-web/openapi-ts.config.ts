import { defineConfig } from "@hey-api/openapi-ts";

export default defineConfig({
  input: "../../packages/api-contract/openapi.json",
  output: {
    format: "prettier",
    lint: "eslint",
    path: "../../packages/erp-sdk/src",
  },
  plugins: [
    "@hey-api/schemas",
    "@hey-api/client-ky",
    {
      dates: true,
      bigint: true,
      name: "@hey-api/transformers",
    },
    {
      enums: "javascript",
      name: "@hey-api/typescript",
    },
    {
      name: "@hey-api/sdk",
      transformer: true,
      validator: {
        request: "valibot",
        response: false,
      },
    },
    "@tanstack/react-query",
  ],
});
