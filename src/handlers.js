const crypto = require('crypto');
const { readAll, writeAll } = require('./storage');
const { validate } = require('./validate');
const { HttpError, sendJson, parseBody } = require('./utils');

function findIndex(products, id) {
  const index = products.findIndex((product) => product.id === id);
  if (index === -1) throw new HttpError(404, 'Product not found');
  return index;
}

async function readValidBody(req, options) {
  const { data, errors } = validate(await parseBody(req), options);
  if (errors.length > 0) throw new HttpError(400, 'Validation failed', errors);
  return data;
}

function getInfo(req, res) {
  sendJson(res, 200, {
    data: {
      fullName: 'Dinmukhammed Sailau',
      group: 'SE-2530',
      variant: 4,
      resource: 'products',
      endpoints: [
        'GET /',
        'GET /api/products?category=',
        'GET /api/products/:id',
        'POST /api/products',
        'PUT /api/products/:id',
        'PATCH /api/products/:id',
        'DELETE /api/products/:id',
      ],
    },
  });
}

async function listProducts(req, res, { query }) {
  let products = await readAll();
  const category = query.get('category');
  if (category !== null) {
    products = products.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  }
  sendJson(res, 200, { count: products.length, data: products });
}

async function getProduct(req, res, { id }) {
  const products = await readAll();
  sendJson(res, 200, { data: products[findIndex(products, id)] });
}

async function createProduct(req, res) {
  const data = await readValidBody(req);
  const products = await readAll();
  const now = new Date().toISOString();
  const product = { id: crypto.randomUUID(), ...data, createdAt: now, updatedAt: now };
  products.push(product);
  await writeAll(products);
  sendJson(res, 201, { data: product }, { Location: `/api/products/${product.id}` });
}

// PUT and PATCH: first check that the record exists (404), then the body (400).
async function saveChanges(req, res, id, partial) {
  findIndex(await readAll(), id);
  const data = await readValidBody(req, { partial });

  const products = await readAll();
  const index = findIndex(products, id);
  const old = products[index];
  const base = partial ? old : { id: old.id, createdAt: old.createdAt };
  products[index] = { ...base, ...data, updatedAt: new Date().toISOString() };
  await writeAll(products);
  sendJson(res, 200, { data: products[index] });
}

const replaceProduct = (req, res, { id }) => saveChanges(req, res, id, false);
const updateProduct = (req, res, { id }) => saveChanges(req, res, id, true);

async function deleteProduct(req, res, { id }) {
  const products = await readAll();
  products.splice(findIndex(products, id), 1);
  await writeAll(products);
  res.writeHead(204);
  res.end();
}

module.exports = {
  getInfo,
  listProducts,
  getProduct,
  createProduct,
  replaceProduct,
  updateProduct,
  deleteProduct,
};
