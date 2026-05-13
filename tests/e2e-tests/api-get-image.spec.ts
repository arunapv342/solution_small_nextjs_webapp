import { test, expect, request } from '@playwright/test';

test('@positive @api @e2e should return images list', async ({ request }) => {
    const response = await request.get('/api/images');
    // Status validation
    expect(response.status()).toBe(200);

    // Validate images are returned
    const body = await response.json();
    expect(response.headers()['content-type'])
       .toContain('application/json');
    // Verify count of images returned
    if (body.length === 0) {
        console.log('Zero items present in response');
    } else {
        console.log(`${body.length} items present in response`);
    }
});

test('@e2e @api validate image object schema', async ({ request }) => {

    const response = await request.get('/api/images');

    expect(response.status()).toBe(200);

    const body = await response.json();

    // Validate response is array
    expect(Array.isArray(body)).toBe(true);

    // Validate array not empty
    expect(body.length).toBeGreaterThan(0);

    const image = body[0];

    // Schema validation
    expect(image).toHaveProperty('id');
    expect(image).toHaveProperty('title');
    expect(image).toHaveProperty('image');
    expect(image).toHaveProperty('keywords');
    expect(image).toHaveProperty('uploadDate');

    // Type validation
    expect(typeof image.id).toBe('string');
    expect(typeof image.title).toBe('string');
    expect(typeof image.image).toBe('string');
    expect(Array.isArray(image.keywords)).toBe(true);

});