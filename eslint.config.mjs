import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Plain <img> on purpose: the CSS sizes every image exactly as the original
    // static site did, and next/image would change that markup.
    rules: { "@next/next/no-img-element": "off" },
  },
  {
    // Albus is the original vanilla script ported unchanged (var-based, untyped).
    files: ["src/lib/albus.ts"],
    rules: {
      "no-var": "off",
      "@typescript-eslint/ban-ts-comment": "off",
      "@typescript-eslint/no-unused-vars": "off",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
