# Food Delivery Platform

Customers browse nearby restaurants, order meals and reopen receipts. Restaurant owners manage their menus. The **React** and **React Native** clients share a **Node.js/Express API** backed by **MongoDB**. A separate **C++17** service ranks products over TCP.

I’m Andashaw Tefalet, one of three developers who built this platform at Bar-Ilan University. My development work spanned the REST API, the C++ service, and both web and mobile applications. Alongside my development responsibilities, I served as the team’s Scrum Master.

[Selected Contributions](#selected-contributions) · [Run locally](#getting-started) · [System architecture](#system-architecture) · [Try the recommendation engine](docs/recommendations.md)

## Application Preview

![Nearby restaurants in the React web app, ordered by distance](docs/images/nearby-restaurants.png)

<details>
<summary>See the cart, receipt and mobile views</summary>

| Menu and cart | Receipt after checkout |
|:---:|:---:|
| ![Three dishes in a cart before checkout](docs/images/menu-and-cart.png) | ![Saved order with the same dishes and total](docs/images/order-receipt.png) |

<p align="center">
  <img src="docs/images/mobile-restaurants.png" width="265" alt="Customer restaurant list in Expo Web">
  <img src="docs/images/mobile-owner-dark.png" width="265" alt="Restaurant manager dashboard in dark mode in Expo Web">
</p>

These screenshots use sample restaurants and accounts. The mobile views show the React Native app running in Expo Web.

</details>

## Key Features

- **Customers** can search by name or cuisine, compare distances, adjust quantities and place an order.
- **Owners** can create restaurants and add or remove dishes. The API checks the owner’s role and restaurant ownership.
- **Order history** stores item names, prices and quantities at checkout. Customers can reopen a receipt from either client.

## Selected Contributions

Throughout the project, I collaborated with my teammates to develop features, integrate system components, and resolve technical challenges. As Scrum Master, I also helped coordinate our sprints and development workflow using Jira.

Below are selected examples of my technical contributions.

- **Backend & REST API** — I implemented the initial [routes and controllers](https://github.com/AndyTefalet/Food-Delivery-Platform/commit/394e751763eeb35061461f923c93c28f533da562) for restaurants, products, orders, and search. I [registered the routes in Express and added catalog seeding](https://github.com/AndyTefalet/Food-Delivery-Platform/commit/a5e6218f5d58ddca704169e8e6a15e8c4f973925) so both clients could load sample restaurants and menus on first launch.
- **C++ & TCP Communication** — I extended the [command parser](https://github.com/AndyTefalet/Food-Delivery-Platform/commit/c46d8f93ab8f588887f15aa5fa10fb5203771f25) to handle `POST` requests for creating user histories and `GET` requests for recommendations. I built the [adapter](https://github.com/AndyTefalet/Food-Delivery-Platform/commit/c36ea908c0113eba19bc7232d621f403c1e12229) that captures command output so the TCP server can send it back to the client.
- **Web & Mobile Development** — I added [password validation and confirmation](https://github.com/AndyTefalet/Food-Delivery-Platform/commit/7eed1e41af3c3c2bb6d10bf56c8e53f272e23676) to the React registration form. In React Native, I [updated the restaurant and menu screens](https://github.com/AndyTefalet/Food-Delivery-Platform/commit/9aecafeac78bbde8feee78c91c4c809ab2858e21) to fetch fresh data whenever they regain focus, so users see changes without a manual reload.
- **Testing** — I wrote [GoogleTest cases](https://github.com/AndyTefalet/Food-Delivery-Platform/commit/743701dd137435ff68a0fc3279abce676229f7b7) to verify the exact responses the C++ adapter returns for valid recommendation requests and invalid commands, including the spacing between product IDs and the trailing newline.

## System Architecture

```mermaid
flowchart TD
    Web["React web"] -->|HTTP / JSON| API["Node.js + Express"]
    Mobile["React Native + Expo"] -->|HTTP / JSON| API
    API -->|Mongoose| DB[("MongoDB")]
    API -.->|TCP · VIEW rejected| Engine["C++17 recommender"]
    Python["Python CLI"] <-->|TCP · line protocol| Engine
    Engine <-->|Read and write| File[("Local history file")]
```

### Tech Stack

| Layer | Implementation |
| --- | --- |
| [Clients](docs/clients.md) | JavaScript, React Router, React Native, Expo SDK 54, React Navigation |
| [REST API](docs/api.md) | Node.js, Express 5, JWT bearer tokens |
| [Storage](docs/data-model.md) | MongoDB 7, Mongoose 8, file storage for the C++ service |
| [Build and tests](docs/running.md) | Docker Compose, CMake, GoogleTest, Jest, React Testing Library |

### Recommendation System

The C++ engine scores users by shared product history. Among users who viewed the selected item, it gives more weight to those with greater overlap. It excludes previously seen products and returns up to ten IDs.

Try it with the [Python TCP client](docs/recommendations.md). The [product detail handler](docs/architecture.md#product-views) sends `VIEW` with MongoDB IDs. The engine accepts integer IDs and a different command set, so the apps do not display recommendations.

## Getting Started

Install Docker with Compose v2 or later, Git and OpenSSL. Use sample accounts and data for this local demo.

```sh
git clone https://github.com/AndyTefalet/Food-Delivery-Platform.git
cd Food-Delivery-Platform
```

### Environment Configuration

Generate a local signing key on first setup. The defaults expose the web app on port `3000`, the API on `5050` and TCP on `12345`.

```sh
test -f .env || (umask 077 && sed "s/^JWT_SECRET=$/JWT_SECRET=$(openssl rand -hex 32)/" .env.example > .env)
```

### Running with Docker

```sh
docker compose up --build -d --wait
```

Once the web server has compiled, open [the web app](http://127.0.0.1:3000), select **Sign up** and log in. The API seeds two restaurants on an empty database. Choose **View Menu**, add a dish, select **Complete Order** and open **My Order History**.

[Start Expo separately](mobile/README.md) or see the [local setup guide](docs/running.md) for port changes and troubleshooting. Run `docker compose stop` to stop the services and retain the data.

### Testing

```sh
docker build --target builder -t food-delivery-tests .
docker run --rm --network none food-delivery-tests ctest --test-dir build --output-on-failure
docker compose exec -T frontend npm test -- --watchAll=false --runInBand
```

The suites cover 39 C++ cases and two React flows. See the [verification guide](docs/running.md#verification) for API and TCP checks.

## Project Structure

| Path | Contents |
| --- | --- |
| [client/](client/) · [mobile/](mobile/) | React and Expo applications |
| [src/](src/) | Express API, C++ server and Python client |
| [src/CLI_Andy/](src/CLI_Andy/) · [src/RecommandCmake/](src/RecommandCmake/) · [src/storage/](src/storage/) | Command handlers, ranking algorithm and file storage |
| [tests/](tests/) | Parser and command tests. Storage and ranking tests live alongside their modules. |
| [docs/](docs/architecture.md) | Request flows, data model, protocol and setup guides |

## Team & Acknowledgments

**Ilay Helfgott**, **Andashaw Tefalet**, and **Ido Naor** built this platform together at Bar-Ilan University. Throughout the project, we planned sprints in Jira, reviewed each other’s pull requests, and worked together to resolve integration issues as we merged our feature branches.

The project draws inspiration from food delivery platforms and has no official affiliation with Wolt.
