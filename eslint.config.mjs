import { FlatCompat } from "@eslint/eslintrc";

const compat = new FlatCompat({
  baseDirectory: import.meta.dirname,
});

export default [
  {
    ignores: ["convex/_generated/**", ".next/**", "next-env.d.ts", "**/*.stories.tsx"],
  },
  ...compat.extends("next/core-web-vitals", "next/typescript", "prettier"),
];
