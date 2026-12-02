import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import quality from "./eslint-rules/index.cjs";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    plugins: {
      quality,
    },
    rules: {
      // Quality Gate do Vibe Coding Toolkit: teto de 350 linhas por arquivo
      "quality/max-lines": ["warn", { max: 350 }],
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "scratch/**",
    "eslint-rules/**",
  ]),
]);

export default eslintConfig;
