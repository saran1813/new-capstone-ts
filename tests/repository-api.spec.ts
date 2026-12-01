import { test, expect } from '@playwright/test';
import { repositoryData } from '../test-data/repositories';

test('GitHub public repository API returns repository details', async ({ request }) => {
  const response = await request.get(repositoryData.apiUrl, {
    headers: {
      Accept: 'application/vnd.github+json'
    }
  });

  expect(response.status()).toBe(200);

  const repository = await response.json();

  expect(repository.full_name).toBe(repositoryData.fullName);
  expect(repository.name).toBe(repositoryData.name);
  expect(repository.private).toBe(false);
  expect(repository.html_url).toBe(repositoryData.pageUrl);
});
