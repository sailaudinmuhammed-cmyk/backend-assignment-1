const fs = require('fs/promises');
const path = require('path');

const FILE = path.join(__dirname, '..', 'data', 'products.json');

async function writeAll(products) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(products, null, 2));
}

async function readAll() {
  try {
    return JSON.parse(await fs.readFile(FILE, 'utf8'));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    await writeAll([]);
    return [];
  }
}

module.exports = { readAll, writeAll };
