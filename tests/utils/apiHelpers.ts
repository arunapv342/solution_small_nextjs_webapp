// utils/apiHelpers.ts

import { APIRequestContext } from '@playwright/test';

export async function getImageCount(
  request: APIRequestContext
): Promise<number> {

  const response = await request.get('/api/images');

  if (response.status() !== 200) {
    throw new Error(`Failed to fetch images: ${response.status()}`);
  }

  const responseBody = await response.json();

  return responseBody.length;
}