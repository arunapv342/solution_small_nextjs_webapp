import { test, expect, request } from '@playwright/test';
import testData from '../testdata/test-data.json';

test.describe('DELETE /api/images', () => {
  test('@positive @api @e2e Deleting single image by valid id', async ({ request }) => {
    const response = await request.delete('/api/images', {
      params: {
        id: testData.delete_valid_data_id,
      },
      headers: {
        'Content-Type': 'application/json',        
      },
    });

    // Validate status
    expect(response.status()).toBe(200);

    // Parse response body
    const responseBody = await response.body();
    console.log(responseBody);

    // assert success
    //expect(responseBody).toHaveProperty('success', true);
    //expect(responseBody).toContain('deleted');
  });

    test('@negative @api Deleting image by invalid id', async ({ request }) => {
    const response = await request.delete('/api/images', {
      params: {
        id: testData.delete_invalid_data_id,
      },
      headers: {
        'Content-Type': 'application/json',        
      },
    });

    // Validate status
    expect(response.status()).toBe(404);

    // Parse response body
    const responseBody = await response.statusText();

    console.log(responseBody);

    // assert not found
    expect(responseBody).toMatch(/not found/i);
  });

  test('@positive @batch @api @e2e Delete multiple images by ids', async ({ request }) => {

  const ids = testData.delete_multiple_data_ids; 
  // Format: ["id1", "id2", "id3"]
  for (const id of ids) {

    const response = await request.delete('/api/images', {
      params: { id },
      headers: {
        'Content-Type': 'application/json',
      },
    });

    expect(response.status()).toBe(200);
    const body = await response.text();
    console.log(`Deleted ${id}:`, body);
  }
});
});