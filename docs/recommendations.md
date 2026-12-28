# Recommendation engine

The [C++17 server](../src/main.cpp) accepts TCP connections one at a time. A connection can carry several commands. Each line ends in a newline. The reader accumulates partial reads, splits complete lines and strips a trailing carriage return.

## Try it locally

Start the [Compose services](running.md), then run the Python 3 client from the repository root.

```sh
python3 src/client.py 127.0.0.1 12345
```

In a fresh server container, enter these lines. Use new user IDs if you already ran this example.

```text
POST 101 10 20
POST 102 10 20 30 40
POST 103 10 20 40
GET 101 20
exit
```

The three inserts each return `201 Created`. The query returns the following result.

```text
200 Ok

40 30
```

Users 102 and 103 each share two products with user 101. Both viewed the reference product 20. Product 40 earns two points from each, for a total of four. Only user 102 viewed product 30, so it earns two points. Products 10 and 20 are already in user 101’s history.

The [ranking implementation](../src/RecommandCmake/RecommendLogicAlgo.cpp) counts overlap in `calcSimu`, adds each qualifying user’s similarity score to unseen products in `calcRele` and returns up to ten IDs in `calcList`. Ties go to the lower product ID.

## Protocol

These are case-insensitive text commands over a TCP socket. The numeric status lines resemble HTTP. The Python client sends each command directly without HTTP headers.

| Command | Effect | Success |
| --- | --- | --- |
| `POST userId productId ...` | Create a history for a new user. | `201 Created` |
| `PATCH userId productId ...` | Append new products to an existing history. | `204 No Content` |
| `DELETE userId productId ...` | Remove the requested products if all are present. | `204 No Content` |
| `GET userId productId` | Rank other products using this context. | `200 Ok` followed by a blank line and the ranked IDs |
| `help` | Show the accepted syntax. | Usage text |

The [parser](../src/CLI_Andy/CommandParser.cpp) checks the command structure and builds a command object. Malformed input returns `400 Bad Request`. State checks happen during execution. For example, creating an existing user or updating an unknown user returns `404 Not Found`.

[AndyCLI](../src/CLI_Andy/AndyCLI.cpp) captures each command’s output and returns a string to the socket loop. The algorithm reads from `InterfaceDataProvider`, which lets tests substitute a [mock provider](../src/RecommandCmake/MockDataProvider.h) for [FileStorage](../src/storage/FileStorage.h).

## Storage and integration

The server loads `data/users.txt` at startup and rewrites the file after mutations. Each line has the form `userId:productId,productId`. A [sample file](../data/users.example.txt) shows the format. The Compose container starts with an empty history, separate from MongoDB. Its file survives a stop and restart of that container and is lost when Docker replaces the container.

The [Node integration](architecture.md#product-views) uses an unsupported `VIEW` command. The Python client above exercises the supported protocol directly.
