/**
 * Product Catalog & DOM Discovery Helper for SauceDemo
 */
function extractProductCatalog() {
  const cards = document.querySelectorAll('.inventory_item');
  const catalog = [];

  cards.forEach((card, index) => {
    const nameEl = card.querySelector('.inventory_item_name');
    const descEl = card.querySelector('.inventory_item_desc');
    const priceEl = card.querySelector('.inventory_item_price');
    const btnEl = card.querySelector('button');

    const name = nameEl ? nameEl.textContent?.trim() || '' : '';
    const desc = descEl ? descEl.textContent?.trim() || '' : '';
    const priceText = priceEl ? priceEl.textContent?.trim() || '$0' : '$0';
    const price = parseFloat(priceText.replace('$', '')) || 0;
    const buttonText = btnEl ? btnEl.textContent?.trim() || '' : '';

    catalog.push({
      index,
      name,
      description: desc,
      price,
      buttonText,
    });
  });

  return catalog;
}

function calculateTotalPrice(productNames) {
  const cards = document.querySelectorAll('.inventory_item');
  let total = 0;
  cards.forEach((card) => {
    const nameEl = card.querySelector('.inventory_item_name');
    const priceEl = card.querySelector('.inventory_item_price');
    const name = nameEl ? nameEl.textContent?.trim() || '' : '';
    const priceText = priceEl ? priceEl.textContent?.trim() || '$0' : '$0';
    const price = parseFloat(priceText.replace('$', '')) || 0;

    if (productNames.includes(name)) {
      total += price;
    }
  });
  return total;
}

module.exports = {
  extractProductCatalog,
  calculateTotalPrice,
};
