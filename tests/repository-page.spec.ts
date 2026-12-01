import { test, expect } from '../fixtures/test-fixtures';
import { repositoryData } from '../test-data/repositories';

test.beforeEach(async ({ repositoryPage }) => {
  await repositoryPage.open();
});

test('public Playwright repository page is displayed', async ({ repositoryPage }) => {
  await expect(repositoryPage.identity.repositoryName).toBeVisible();
  await expect(repositoryPage.identity.repositoryName).toHaveText(repositoryData.name);
  await expect(repositoryPage.page).toHaveTitle(/microsoft.*playwright/i);
});
