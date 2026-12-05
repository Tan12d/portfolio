import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import jsxA11y from "eslint-plugin-jsx-a11y";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  // Next registers the jsx-a11y plugin but turns on only a few of its rules; use the full recommended set.
  { files: ["**/*.{js,jsx,ts,tsx}"], rules: jsxA11y.flatConfigs.recommended.rules },
  // shortcut: the codebase predates linting, so these style and React-compiler rules warn instead of
  // failing (about 120 hits, mostly in registry components under components/ui). Accessibility rules
  // stay errors. Turn these back to "error" once the warnings are cleaned up.
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/ban-ts-comment": "warn",
      "@typescript-eslint/no-unsafe-function-type": "warn",
      "prefer-const": "warn",
      "import/no-anonymous-default-export": "warn",
      "react-hooks/refs": "warn",
      "react-hooks/purity": "warn",
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/immutability": "warn",
    },
  },
  globalIgnores([".next/**", "out/**", "next-env.d.ts", "graphify-out/**", "test-results/**", "playwright-report/**"]),
]);
