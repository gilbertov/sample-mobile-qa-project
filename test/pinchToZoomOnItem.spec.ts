describe('Perform Pinch to Zoom gesture on first item', () => {
	it('Performs Pinch gesture to view first sample image', async () => {
		//const itemName = await $('p*=Wireless Headphones');
		const itemImage = await $('div[data-testid="product-image-1"]');
		const zoomedInImage = await $('div[data-testid="zoomable-image"]');
		// click on lamp
		await itemImage.click();

		// get the normal (pre-pinch) scale
		const normalStyleAttr = await zoomedInImage.getAttribute('style');
		const normalScaleMatch = normalStyleAttr?.match(/scale\(([\d.]+)\)/);
		const normalScale = normalScaleMatch ? parseFloat(normalScaleMatch[1]) : 1.0;

		// slow down so I can see it perform pinch open gesture
		await browser.pause(1000);

		// W3C touch actions for pinch-open (two fingers moving apart)
		// finger1 moves from center toward top-left, finger2 toward bottom-right
		const finger1 = browser.action('pointer', { parameters: { pointerType: 'touch' } });
		const finger2 = browser.action('pointer', { parameters: { pointerType: 'touch' } });

		finger1
			.move({ x: 200, y: 225 })
			.down()
			.pause(100)
			.move({ x: 100, y: 200, duration: 500 })
			.up();

		finger2
			.move({ x: 200, y: 225 })
			.down()
			.pause(100)
			.move({ x: 300, y: 250, duration: 500 })
			.up();

		await browser.actions([finger1, finger2]);

		// extract scale value from style and verify it increased after pinch-to-zoom
		const styleAttr = await zoomedInImage.getAttribute('style');
		console.log(styleAttr);
		const scaleMatch = styleAttr?.match(/scale\(([\d.]+)\)/);
		const endScale = scaleMatch ? parseFloat(scaleMatch[1]) : 0;
		expect(endScale).toBeGreaterThan(normalScale);

	});
	
});