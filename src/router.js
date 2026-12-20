const handlers = require('./handlers');
const { sendError } = require('./utils');

const routes = [
  { pattern: /^\/$/, methods: { GET: handlers.getInfo } },
  {
    pattern: /^\/api\/products$/,
    methods: { GET: handlers.listProducts, POST: handlers.createProduct },
  },
  {
    pattern: /^\/api\/products\/([^/]+)$/,
    methods: {
      GET: handlers.getProduct,
      PUT: handlers.replaceProduct,
      PATCH: handlers.updateProduct,
      DELETE: handlers.deleteProduct,
    },
  },
];

async function route(req, res) {
  const url = new URL(`http://localhost${req.url}`);

  for (const { pattern, methods } of routes) {
    const match = url.pathname.match(pattern);
    if (!match) continue;

    if (!Object.hasOwn(methods, req.method)) {
      const allow = Object.keys(methods).join(', ');
      return sendError(res, 405, 'Method not allowed', undefined, { Allow: allow });
    }
    return methods[req.method](req, res, { id: match[1], query: url.searchParams });
  }
  sendError(res, 404, 'Route not found');
}

module.exports = { route };
