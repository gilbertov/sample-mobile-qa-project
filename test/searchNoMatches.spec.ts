describe('Enter a search term that will not match', () => {
	it('Shows No products found message', async () => {
		const noMatchesMessage = await $('p*=No products found');
		const nonExistentItem = 'Hamburger';
		const searchBox = await $('input[data-testid="search-input"]');

		// enter non-existent item into search box, verify no products found is displayed
		await searchBox.setValue(nonExistentItem);
		await noMatchesMessage.waitForDisplayed();
	});
});