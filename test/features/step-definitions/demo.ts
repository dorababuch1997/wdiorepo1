import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect } from 'expect-webdriverio';

// --- Selectors (Google's main search input) ---
const GOOGLE_SEARCH_INPUT = '#APjFqb'; // The ID of the search bar

// ---------------------------------------------
// 1. GIVEN: Open the Google page
// ---------------------------------------------
Given('Google page is opened', async () => {
    // Navigate to Google
    await browser.url('https://www.google.com');
    
    // Wait for the main search input field to be visible and ensure the page is loaded
    await $(GOOGLE_SEARCH_INPUT).waitForDisplayed({ timeout: 5000 });
});

// ---------------------------------------------
// 2. WHEN: Search with the item from the Examples table
// ---------------------------------------------
When('search with {string}', async (searchItem) => {
    const searchInput = await $(GOOGLE_SEARCH_INPUT); 
    
    // 1. Type the search item into the input field
    console.log(`Searching for: ${searchItem}`);
    await searchInput.setValue(searchItem); 
    
    // 2. Submit the form/press Enter
    await browser.keys('Enter'); 
    
    // 3. Wait for the search results page to fully load
    await browser.pause(2000); // Simple wait to allow results to process
    
    // 4. Click the first search result that contains the expected URL base
    // This is a common pattern to ensure navigation to the target site.
    const expectedLink = await $(`a[href*="${searchItem.toLowerCase()}"]`);
    await expectedLink.click();
});

// ---------------------------------------------
// 3. THEN: Assert that the final URL matches the expected result
// ---------------------------------------------
Then('url should match {string}', async (expectedout) => {
    // Get the current URL from the browser
    const currentUrl = await browser.getUrl();
    
    // Use the expect assertion library to check if the current URL contains the expected part
    // We use .toContain() because the URL often has query parameters or www/https prefixes
    await expect(currentUrl).toContain(expectedout);
    console.log(`Verification Passed! Current URL contains: ${expectedout}`);
});