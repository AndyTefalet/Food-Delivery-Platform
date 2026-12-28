# REST API

The [Express application](../src/app.js) listens at `http://127.0.0.1:5050` through Compose. Requests and responses use JSON. Send `Authorization: Bearer <token>` for authenticated routes.

## Accounts and catalog

| Method | Path | Access and result |
| --- | --- | --- |
| GET | `/api/test` | Returns the API status after database initialization. |
| POST | `/api/users/register` or `/api/users` | Registers a name, email and password. The default role is `customer`. |
| POST | `/api/users/login` or `/api/tokens` | Accepts an email or username, password and optional `requestedRole`. Returns a JWT. |
| GET | `/api/users/:userId` | Looks up a profile by ID. |
| GET | `/api/restaurants` | Lists active restaurants. Pass both `latitude` and `longitude` to sort by distance and return `distanceKm`. |
| GET | `/api/restaurants/:id` | Finds a restaurant by ID. |
| GET | `/api/search/:query` | Returns separate `restaurants` and `products` arrays using a case-insensitive substring search. |
| GET | `/api/restaurants/:id/products` | Returns active menu items for the restaurant. |
| GET | `/api/restaurants/:id/products/:pId` | Requires a token. Returns a product and attempts to [report the view](architecture.md#product-views). |

The [product router](../src/routes/productsRoutes.js) is mounted under both `/api/restaurants` and `/api/products`. The clients use `/api/products/:id/products` to fetch a menu.

## Owner operations

[Middleware](../src/tokenChecker.js) checks the token and role. The controllers also check the signed-in owner’s email against the restaurant before changes to an existing listing or menu.

| Method | Path | Operation |
| --- | --- | --- |
| POST | `/api/restaurants` | Create with `name`, `foodType`, `latitude` and `longitude`. |
| PATCH / DELETE | `/api/restaurants/:id` | Edit fields or mark the restaurant inactive. |
| POST | `/api/restaurants/:id/products` | Add a named dish with a positive price. Returns its path in `Location`. |
| PATCH / DELETE | `/api/restaurants/:id/products/:pId` | Update a dish or mark it inactive. |

## Orders

All [order routes](../src/routes/ordersRoutes.js) require a token. The API associates the order with the customer ID from that token.

| Method | Path | Operation |
| --- | --- | --- |
| GET | `/api/orders` | List the signed-in customer’s orders. |
| POST | `/api/orders` | Save a non-empty order and return `201` with the order and its location. |
| GET | `/api/orders/:id` | Fetch a receipt for the signed-in customer. |
| PATCH | `/api/orders/:id` | Update an order that has not been canceled. |
| DELETE | `/api/orders/:id` | Set the status to `canceled`. The order stays in history. |

An example request body for `POST /api/orders` follows. Use the item ID from the menu you fetched.

```json
{
  "restaurantName": "Burger House",
  "items": [
    { "id": "<menu-item-id>", "name": "Classic Cheeseburger", "quantity": 2, "price": 45 }
  ],
  "total": 90
}
```

[Data model](data-model.md) · [Request flows](architecture.md) · [Setup](running.md)
