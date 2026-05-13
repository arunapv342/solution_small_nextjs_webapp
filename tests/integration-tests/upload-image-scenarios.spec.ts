import { test, expect } from '@playwright/test';
import { GalleryHomePage } from '../pages/GalleryHomePage';
import { UploadImageDialog } from '../pages/UploadImageDialog';
import { getImageCount } from '../utils/apiHelpers';

test('@integration should submit new image successfully', async ({ page, request }) => {

  await page.route('/api/images', async route => {
    if (route.request().method() === 'POST') {
      return route.fulfill({
        status: 201,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          message: 'Image uploaded successfully'
        }),
      });
    }

    return route.continue();
  });

  const gallery = new GalleryHomePage(page);
  await gallery.goto();

  //const initialCount = await gallery.getImageCount();
  const initialCount = await getImageCount(request);
  console.log("initialcount",initialCount);

  await gallery.openAddImage();

  const uploaddialog = new UploadImageDialog(page);

  await uploaddialog.fillForm(
    'Purpleflower',
    'https://unsplash.com/photos/a-single-purple-flower-in-a-glass-vase-FM-Sn1bSTfk',
    'flower,purpleflower'
  );

  // Wait for API response
  const responsePromise = page.waitForResponse(
    response =>
      response.request().method() === 'POST' &&
      response.url().includes('api/images')
  );

  await uploaddialog.submit();
  const response = await responsePromise;

  //Verify API response status
  expect(response.status()).toBe(201);

   //Verify image added by checking the image count
  const finalCount = await getImageCount(request);
  console.log("finalCount",finalCount);
  expect(finalCount).toBe(initialCount + 1);
});