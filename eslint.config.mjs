// eslint.config.mjs
import next from "eslint-config-next";

export default [
  // base do Next
  next(),
  {
    rules: {
      // ↓ não travar build por these
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-empty-object-type": "off",
      "@typescript-eslint/no-unused-vars": ["warn", { "argsIgnorePattern": "^_" }],
      "prefer-const": "warn",
      // opcional: ignora eslint no build do Next se preferir
      // "no-console": "off",
    },
  },
];