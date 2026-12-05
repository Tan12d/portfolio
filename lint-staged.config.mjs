// Runs on `git commit` via the Husky pre-commit hook (.husky/pre-commit), only on staged files.
// A non-zero exit from any task aborts the commit. Skip once with `git commit --no-verify`.
const config = {
  // Lint (and auto-fix) only the staged JS/TS files. Errors block the commit; warnings do not (same as CI).
  "*.{js,mjs,cjs,jsx,ts,tsx}": "eslint --fix",
  // Types are whole-program, so check the project once (the function form drops the file list).
  "*.{ts,tsx}": () => "tsc --noEmit -p .",
  // Translation dictionaries: same completeness check the build runs.
  "src/i18n/**/*.ts": () => "node scripts/check-translations.mjs",
};

export default config;
