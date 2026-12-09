import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "design-export/**",
    // Reference oracle copied verbatim from the prototype (see the test beside it).
    "src/features/cim/utils/dashboard/__fixtures__/**",
  ]),
]);
