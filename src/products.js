import { apiRequest } from './api.js';

const list = document.querySelector('#product-list');
const status = document.querySelector('#product-status');

function renderProduct(product) {
  const article = document.createElement('article');
  article.className = 'product-card';

  const image = document.createElement('img');
  image.src = product.image;
  image.alt = `${product.name} illustration`;

  const name = document.createElement('h3');
  name.textContent = product.name;
  const description = document.createElement('p');
  description.textContent = product.description;
  const price = document.createElement('p');
  price.className = 'product-price';
  price.textContent = `$${Number(product.price).toFixed(2)}`;

  article.append(image, name, description, price);
  return article;
}

async function loadProducts() {
  try {
    const { products } = await apiRequest('/api/products');
    list.replaceChildren(...products.map(renderProduct));
    status.textContent = `${products.length} watches available.`;
  } catch (error) {
    status.textContent = `Unable to load watches. ${error.message}`;
  }
}

loadProducts();
