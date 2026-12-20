# Assignment 1: Products API

- Name: Dinmukhammed Sailau
- Group: SE-2530
- Last digit of student ID: 4
- Variant: 4 (Products)

## Install and run

Requires Node.js 22 or newer.

    npm install
    npm start
    npm run dev

## Endpoints

| Endpoint | curl example |
|---|---|
| `GET /` | `curl http://localhost:3000/` |
| `GET /api/products` | `curl "http://localhost:3000/api/products?category=electronics"` |
| `GET /api/products/:id` | `curl http://localhost:3000/api/products/ID` |
| `POST /api/products` | `curl -X POST http://localhost:3000/api/products -H "Content-Type: application/json" -d '{"name":"Mouse","category":"electronics","price":8000,"inStock":true}'` |
| `PUT /api/products/:id` | `curl -X PUT http://localhost:3000/api/products/ID -H "Content-Type: application/json" -d '{"name":"Mouse","category":"electronics","price":8000,"inStock":true}'` |
| `PATCH /api/products/:id` | `curl -X PATCH http://localhost:3000/api/products/ID -H "Content-Type: application/json" -d '{"price":7500}'` |
| `DELETE /api/products/:id` | `curl -X DELETE http://localhost:3000/api/products/ID` |

## AI usage statement

I used Claude (Anthropic) to generate the source code, sample data, Postman collection and README.
