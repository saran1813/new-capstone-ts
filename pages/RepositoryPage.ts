import { Page, Locator } from '@playwright/test';
import { RepositoryIdentity } from '../components/RepositoryIdentity';
import { repositoryData } from '../test-data/repositories';

export class RepositoryPage {
  readonly page: Page;
  readonly identity: RepositoryIdentity;
  readonly pageHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.identity = new RepositoryIdentity(page);
    this.pageHeading = page.locator('#repo-title-component');
  }

  async open() {
    await this.page.goto(repositoryData.pageUrl, {
      waitUntil: 'domcontentloaded'
    });
  }

  async getRepositoryName() {
    return await this.identity.repositoryName.innerText();
  }

  async getPageTitle() {
    return await this.page.title();
  }
}
