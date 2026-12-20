const http = require('http');
const { route } = require('./router');
const { HttpError, sendError } = require('./utils');

const PORT = process.env.PORT || 3000;

function logRequest(req, res) {
  const start = Date.now();
  res.on('finish', () => {
    const time = new Date().toISOString();
    console.log(`[${time}] ${req.method} ${req.url} ${res.statusCode} - ${Date.now() - start}ms`);
  });
}

const server = http.createServer(async (req, res) => {
  logRequest(req, res);
  try {
    await route(req, res);
  } catch (error) {
    if (error instanceof HttpError) {
      sendError(res, error.status, error.message, error.details);
    } else {
      console.error(error);
      sendError(res, 500, 'Internal server error');
    }
  }
});

server.listen(PORT, () => console.log(`Server is running on http://localhost:${PORT}`));
