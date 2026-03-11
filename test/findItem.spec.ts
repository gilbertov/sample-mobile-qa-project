describe('Scroll down until item is found', () => {
	it('Keep scrolling until item is found', async () => {
		const itemName = await $('h3*=Air Fryer');
		const maxScrolls = 4;
		let scrollCount = 0;
		let foundItem = false;

		// add wait to allow to see transition from login to webshop
		await browser.pause(2000);
		while (scrollCount < maxScrolls) {
			const isDisplayed = await itemName.isDisplayed().catch(() => false);

            if (isDisplayed) {
                foundItem = true;
                break;
            }

            // scroll down using JS since we're in a Chrome browser session
            await browser.execute('window.scrollBy(0, 700)');

            // add wait to allow to see scroll events
            await browser.pause(1000);
            scrollCount++;
            console.log(scrollCount);

        }

        if (!foundItem) {
            throw new Error('Can\'t find item');
        }
		
	});
});