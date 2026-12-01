import { test, expect } from '../fixtures/test-fixtures';
import { repositoryData } from '../test-data/repositories';

test('repository name in the UI matches the public API response', async ({
  request,
  repositoryPage
}) => {
  const response = await request.get(repositoryData.apiUrl, {
    headers: {
      Accept: 'application/vnd.github+json'
    }
  });

  expect(response.status()).toBe(200);

  const repository = await response.json();

  await repositoryPage.open();

  await expect(repositoryPage.identity.repositoryName).toBeVisible();
  await expect(repositoryPage.identity.repositoryName).toHaveText(repository.name);
});
