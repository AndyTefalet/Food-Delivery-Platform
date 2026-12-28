# Architecture and request flows

[System diagram](../README.md#system-architecture) · [Run locally](running.md) · [API reference](api.md) · [Data model](data-model.md) · [Clients](clients.md) · [TCP protocol](recommendations.md)

Docker Compose starts the web development server, Express, MongoDB and the C++ server. Expo runs separately. The browser and the Expo app call the same REST endpoints. Only Express connects to MongoDB.

## From sign-in to receipt

1. The client submits credentials and a requested role to `POST /api/users/login`. The [login controller](../src/controllers/usersController.js) signs a one-hour JWT. An owner may sign in as a customer for that session.
2. The client loads active restaurants and the selected menu. React sorts by distance using the coordinates entered at registration. Expo can also send those coordinates to the API for sorting.
3. The cart lives in the client. On checkout, the client posts the restaurant name, line items and total to `/api/orders` with a bearer token.
4. [Order handling](../src/controllers/ordersController.js) checks the payload, takes the customer ID and email from the token, and saves an order with embedded item details. The response carries a `Location` header for the new order.
5. Fetching order history filters by the signed-in user. The receipt uses the stored names, prices and quantities, so it can still show the original purchase after a menu changes.

Checkout records an order. Payment processing and courier dispatch are outside the project scope.

## Menu management

An owner creates a restaurant with a name, cuisine and coordinates. Express records the email from the authenticated session. The [product controller](../src/controllers/productsController.js) checks that the restaurant belongs to that owner before menu changes. Removing a product marks it inactive. Menu lists filter out inactive items.

## Product views

The menu list and single-product detail endpoints have different behavior. Both clients fetch lists. Only an authenticated single-product request calls [reportProductView](../src/recommendationClient.js).

That function opens a TCP socket to `wolt-server:12345`, sends `VIEW <userId> <productId>` and closes the connection without reading a result. The [C++ parser](../src/CLI_Andy/CommandParser.cpp) returns `400 Bad Request` for `VIEW`. Its commands use integer IDs, while the API uses MongoDB ObjectId strings. The HTTP response still returns the requested product.

The recommendation engine has its own data file. [Run a complete example](recommendations.md) using the Python client to populate the history and retrieve a ranked list.
