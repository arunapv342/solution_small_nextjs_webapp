import { test, expect } from '@playwright/test';
import testData from '../testdata/test-data.json';
test('@positive @api @e2e adding image with valid data values', async ({ request }) => {
    const payload = {
    ...testData.post_valid_data_set,
    uploadDate: new Date().toISOString()
  };

  const response = await request.post('/api/images', {
    data: payload
  });

  expect(response.status()).toBe(201);

  //Validating the data is actually saved
  const getRes = await request.get('/api/images');
  const list = await getRes.json();

  const created = list.find((img: any) =>
    img.title === testData.post_valid_data_set.title
  );
  expect(created).toBeTruthy();
});

test('@negative @api @e2e adding image with invalid data values', async ({ request }) => {

  const response = await request.post('/api/images', {
    data: testData.post_invalid_data_set
  });
  console.log(testData.post_invalid_data_set);

  expect(response.status()).toBe(400);

  // Verify API returns correct response structure'
  //const body = await response.json();
  //console.log(body.success);
  //expect(body).toHaveProperty('success');
  //expect(body.success).toBe(true);
});