# GitHub + Playwright TypeScript Capstone

A read-only Playwright TypeScript project that tests the public production repository `microsoft/playwright`.

## Scope

- Page Object Model (POM)
- Reusable component
- Custom fixture and hooks
- Public GitHub REST API GET test
- UI/API integration using the same repository
- Network mocking with `page.route()` and `route.fulfill()`
- HTML report, screenshots, video and trace on failure
- GitHub Actions CI workflow

No GitHub login, personal access token, MFA, repository writes, or destructive actions are used.

## Project structure

```text
github-playwright-capstone/
├── .github/workflows/playwright.yml
├── components/RepositoryIdentity.ts
├── fixtures/test-fixtures.ts
├── pages/RepositoryPage.ts
├── test-data/repositories.ts
├── tests/
│   ├── repository-page.spec.ts
│   ├── repository-api.spec.ts
│   ├── ui-api-integration.spec.ts
│   └── network-mocking.spec.ts
├── .gitignore
├── package.json
├── playwright.config.ts
└── tsconfig.json
```

## Install and run

```bash
npm install
npx playwright install chromium
npx playwright test
```

Open the HTML report:

```bash
npx playwright show-report
```

Run with a visible browser:

```bash
npx playwright test --headed
```

## Push to your own GitHub account

Create an empty public repository in your own GitHub account. Do not add a README, license, or .gitignore during repository creation because this project already contains files.

Then run these commands from the project folder:

```bash
git init
git add .
git commit -m "Add GitHub Playwright capstone"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/github-playwright-capstone.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your own GitHub username. Git may ask you to authenticate to push to your own repository; this is separate from the automated tests, which require no GitHub credentials.
