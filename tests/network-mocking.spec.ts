import { test, expect } from '@playwright/test';
import { repositoryData } from '../test-data/repositories';

test('browser receives a mocked GitHub repository API response', async ({ page }) => {
  const mockedRepository = {
    name: repositoryData.name,
    full_name: repositoryData.fullName,
    private: false,
    html_url: repositoryData.pageUrl,
    description: 'Mock repository response for the Playwright network interception test.'
  };

  await page.route(repositoryData.apiUrl, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      headers: {
        'access-control-allow-origin': '*'
      },
      body: JSON.stringify(mockedRepository)
    });
  });

  await page.goto(repositoryData.pageUrl, {
    waitUntil: 'domcontentloaded'
  });

  const browserResponse = await page.evaluate(async (apiUrl) => {
    const response = await fetch(apiUrl);
    return await response.json();
  }, repositoryData.apiUrl);

  expect(browserResponse.full_name).toBe(repositoryData.fullName);
  expect(browserResponse.name).toBe(repositoryData.name);
  expect(browserResponse.description).toContain('Mock repository response');
});
