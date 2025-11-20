import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect } from 'expect-webdriverio';

// --- GIVEN STEP ---
Given('Google page is opened', async () => {
    // Navigate to Google
    await browser.url('https://www.google.com');
    // Wait for the search input field to be visible
    await $('#APjFqb').waitForDisplayed({ timeout: 5000 });
});

// --- WHEN STEP ---
When('search with {string}', async (searchItem) => {
    // Use the ID of the Google search input field (may change over time)
    const searchInput = await $('#APjFqb'); 
    
    // 1. Type the search item into the input field
    await searchInput.setValue(searchItem); 
    
    // 2. Submit the form/press Enter to initiate the search
    await browser.keys('Enter'); 
    
    // 3. Wait for the search results page to load and find the expected link
    // This assumes the first result is the one you want to click (e.g., WebDriverIO link)
    const expectedLink = await $(`a[href*="${searchItem.toLowerCase()}"]`); 
});