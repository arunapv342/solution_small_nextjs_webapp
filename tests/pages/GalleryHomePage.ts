import { Page, Locator } from '@playwright/test';
import { expect } from '@playwright/test';

export class GalleryHomePage {
  readonly page: Page;
  readonly images: Locator;
  readonly addImageBtn: Locator;
  readonly searchInput: Locator;
  readonly dropDown: Locator
  readonly imageKeywords : Locator
  readonly imageTitle :Locator

  constructor(page: Page) {
    this.page = page;
    this.images = page.locator('.MuiImageListItem-img');
    this.imageTitle=page.locator('.MuiImageListItemBar-title');
    this.addImageBtn = page.getByRole('button', { name: 'Add Image' });
    this.searchInput = page.locator('#input');
    this.dropDown = page.locator('div[role="combobox"]');
    this.imageKeywords=page.locator('.MuiImageListItemBar-subtitle');
  }

  async goto() {
    //await this.page.goto('/');
    await this.page.goto('http://localhost:3000/');
  }

  async openAddImage() {
    await this.addImageBtn.click();
  }

  async search(text: string) {
    await this.searchInput.fill(text);
  }

  async getImageCount() {
    return await this.images.count();
  }

  dropDownItemByKeyword(value: string) {
    return this.page.locator(`li[role="option"][data-value="${value}"]`);
  }

   /*
  This function selects multiple keywords in keyword dropdown.
*/
  async selectDropDownValues(values: string[], allowMissing = false) {
    await this.dropDown.click(); // open dropdown

    for (const value of values) {
      const option=this.dropDownItemByKeyword(value);
      console.log("option value",value);

      const exists = await option.count();
      if (exists === 0){
        if (allowMissing) {
          console.log(`Option not found: ${value}`);
          await this.page.keyboard.press('Escape');
          continue;
        }      
        throw new Error(`Dropdown option not found: ${value}`);
      }
      await option.scrollIntoViewIfNeeded();
      await expect(option).toBeVisible();
      await option.click();
    }
  }

  /*
  This function verifies that search returned only the images
  which has all the selected keywords in keyword dropdown.
*/
  async validateAllResultsContainAllKeywords(keywords: string[]) {
  const subtitles = this.imageKeywords;
  const count = await subtitles.count();
  if (count === 0) {
    console.log('No results found — validating empty state');
    expect(count).toBe(0);
    return;
  }

  for (let i = 0; i < count; i++) {
    const text = (await subtitles.nth(i).textContent())?.toLowerCase() || '';

    for (const keyword of keywords) {
      expect(text).toContain(keyword);
    }
  }
}

 /*
  This function verifies that search functionality works
  for valid image titles.
*/
async validateImageTitles(searchText: string,allowEmpty=false) {
  const titles = this.imageTitle;
  //await expect(titles.first()).toBeVisible();
  const count = await titles.count();
    if (count === 0 && !allowEmpty) {
      throw new Error(`No results found for: ${searchText}`);
    }

  for (let i = 0; i < count; i++) {
    const title =
      (await titles.nth(i).textContent())?.toLowerCase() || '';

    expect(title).toContain(searchText.toLowerCase());
  }
}
}