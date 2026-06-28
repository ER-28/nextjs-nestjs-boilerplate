---
to: package.json
force: true
---
{
  "name": "<%= projectName %>",
  "private": true,
  "packageManager": "pnpm@9.0.0",
  "engines": {
    "node": ">=18"
  },
  "scripts": {
    "build": "turbo build",
    "dev": "turbo dev",
    "lint": "turbo lint",
    "check-types": "turbo check-types",
    "test": "turbo test",
    "format": "prettier --write \"**/*.{ts,tsx,js,jsx,md,json,yml,yaml}\"",
    "format:check": "prettier --check \"**/*.{ts,tsx,js,jsx,md,json,yml,yaml}\"",
    "prepare": "husky"
  },
  "devDependencies": {
    "husky": "^9",
    "hygen": "^6.2.11",
    "lint-staged": "^17",
    "prettier": "^3",
    "turbo": "^2.10",
    "typescript": "5.9.2"
  },
  "lint-staged": {
    "*.{ts,tsx,js,jsx,md,json,yml,yaml}": [
      "prettier --write"
    ]
  }
}
