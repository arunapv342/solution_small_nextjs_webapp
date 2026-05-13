import testData from '../testdata/test-data.json';
import { test } from '../fixtures/gallery-page-fixture';

test('@smoke @ui @searchtext Search by a existing image title', async ({ gallery , page}) => {
    const search_filter=testData.ui_filters['search_existing_title'];
    await page.pause(); 
    await gallery.search(search_filter);
    await gallery.validateImageTitles(search_filter);
});

test('@smoke @ui @searchtext Search by a Non-existing image title', async ({ gallery , page}) => {
    const search_filter=testData.ui_filters['search_non_existing_title'];
    await gallery.search(search_filter);
    await gallery.validateImageTitles(search_filter,true);
    //await page.pause(); 
});

test('@smoke @ui @searchdropdown Search by multiple valid keywords', async ({ gallery }) => {
  const keyword_filters = testData.ui_filters['valid-keywords'];
  await gallery.selectDropDownValues(keyword_filters);
  await gallery.validateAllResultsContainAllKeywords(keyword_filters);
  //await page.pause();    
});

test('@negative @smoke @ui Search by a invalid keywords', async ({ gallery }) => {
  const keyword_filters = testData.ui_filters['invalid-keywords'];
  await gallery.selectDropDownValues(keyword_filters,true);
  await gallery.validateAllResultsContainAllKeywords(keyword_filters);   
});

test('@smoke @ui Validate empty results', async ({ gallery }) => {
  const keyword_filters = testData.ui_filters['keywords_empty_result'];
  await gallery.selectDropDownValues(keyword_filters);
  await gallery.validateAllResultsContainAllKeywords(keyword_filters);
  //await page.pause();    
});