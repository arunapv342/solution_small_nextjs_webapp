import { test, expect } from '@playwright/test';
import { GalleryHomePage } from '../pages/GalleryHomePage';
test.describe('Gallery Integration', () => {
  test.beforeEach(async ({ page }) => {
    await page.route('**/api/images', async route => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([
          {
            "id": "data_id_3",
            "title": "Tea",
            "image": "https://fastly.picsum.photos/id/63/5000/2813.jpg?hmac=HvaeSK6WT-G9bYF_CyB2m1ARQirL8UMnygdU9W6PDvM",
            "uploadDate": "2023-12-31T00:00:00.000Z",
            "keywords": ["tea","mug","cup"]
          }
        ])
      });
    });
  });

  test('@integration displays mocked images', async ({ page }) => {
    const gallery = new GalleryHomePage(page);

    await gallery.goto();

    await expect(page.getByText(/'Tea'/i)).toBeVisible();
  
  });
});
