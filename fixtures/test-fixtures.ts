import { test as base, expect } from '@playwright/test';
import { RepositoryPage } from '../pages/RepositoryPage';

type MyFixtures = {
  repositoryPage: RepositoryPage;
};

export const test = base.extend<MyFixtures>({
  repositoryPage: async ({ page }, use) => {
    const repositoryPage = new RepositoryPage(page);
    await use(repositoryPage);
  }
});

export { expect };
