import { test as base } from '@playwright/test';
import { GalleryHomePage } from '../pages/GalleryHomePage';

export const test = base.extend<{
  gallery: GalleryHomePage;
}>({
  gallery: async ({ page }, use) => {
    const gallery = new GalleryHomePage(page);
    await gallery.goto();
    await use(gallery);
  },
});

export { expect } from '@playwright/test';