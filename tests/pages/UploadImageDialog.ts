import { Page } from '@playwright/test';

export class UploadImageDialog {
  constructor(private page: Page) {}

  titleInput = this.page.locator('#Title');
  urlInput = this.page.locator('#Url');
  keywordsInput=this.page.getByRole('textbox', { name: 'Keywords' });
  submitBtn = this.page.getByRole('button', { name: 'Submit' });

  async fillForm(title: string, url: string, keywords: string) {
    await this.titleInput.fill(title);
    await this.urlInput.fill(url);
    await this.keywordsInput.fill(keywords);
  }

  async submit() {
    await this.submitBtn.click();
  }
}