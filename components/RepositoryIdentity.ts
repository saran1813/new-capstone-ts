import { Page, Locator } from '@playwright/test';

export class RepositoryIdentity {
  readonly repositoryName: Locator;

  constructor(page: Page) {
    this.repositoryName = page.locator(
      '#repo-title-component [data-testid="repo-name-link"], ' +
      '#repository-container-header a[href="/microsoft/playwright"]'
    ).first();
  }
}
