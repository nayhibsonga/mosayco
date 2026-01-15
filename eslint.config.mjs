import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // ===== TypeScript Rules =====
      "@typescript-eslint/no-explicit-any": "error",
      // TypeScript inferirá automáticamente los tipos de retorno
      "@typescript-eslint/explicit-function-return-type": "off",
      "@typescript-eslint/no-unused-vars": ["error", {
        argsIgnorePattern: "^_",
        varsIgnorePattern: "^_",
      }],
      
      // ===== SOLID Principles =====
      "complexity": ["warn", 10],
      "max-lines-per-function": ["warn", {
        max: 50,
        skipBlankLines: true,
        skipComments: true,
      }],
      "max-params": ["warn", 4],
      
      // ===== General Code Quality =====
      "prefer-const": "error",
      "no-console": ["warn", { allow: ["warn", "error"] }],
    },
  },
  // Configuración especial para archivos de página (pueden ser más largos)
  {
    files: ["**/app/**/page.tsx", "**/app/**/layout.tsx"],
    rules: {
      "max-lines-per-function": ["warn", {
        max: 100,
        skipBlankLines: true,
        skipComments: true,
      }],
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
