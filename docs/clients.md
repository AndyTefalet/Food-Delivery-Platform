# Web and mobile clients

Both applications call the [same HTTP API](api.md). The clients hold cart quantities in local state, submit the order on checkout and retrieve saved orders from Express.

## React web

[App.js](../client/src/App.js) uses React Router and an authentication context. The [sign-in form](../client/src/components/AuthPages.jsx) toggles between registration and login. [AuthContext](../client/src/context/AuthContext.jsx) stores the JWT in browser local storage and restores the profile when the page reloads.

| View | Code and behavior |
| --- | --- |
| `/` | [HomeScreen](../client/src/components/HomeScreen.jsx) loads restaurants, filters by name or cuisine and sorts by distance. Signed-out visitors go to login. |
| Menu | [CustomerMenuView](../client/src/components/CustomerMenuView.jsx) loads dishes for the selected restaurant and calculates line totals from quantities. |
| `/history` | The signed-in customer selects an order to view its saved receipt. |
| `/manager` | Owners can open [ManagerConsole](../client/src/components/ManagerConsole.jsx) to create a restaurant and [RestaurantMenuManager](../client/src/components/RestaurantMenuManager.jsx) to add or remove dishes. |

The browser reads `REACT_APP_API_URL` in [api.js](../client/src/api.js). Compose sets it to the published API address. [Run the web app](../client/README.md).

## React Native and Expo

[AppNavigator](../mobile/src/navigation/AppNavigator.js) switches between authentication and role-specific tabs. Customers see restaurants, orders and a profile. Owners also have a management tab. The app saves the session and theme using AsyncStorage.

- [RestaurantsScreen](../mobile/src/screens/RestaurantsScreen.js) combines local filtering with API search, accepts pull-to-refresh and reloads on focus.
- [RestaurantMenuScreen](../mobile/src/screens/RestaurantMenuScreen.js) refreshes the menu when the screen regains focus. Checkout asks the user to confirm the order.
- [OrdersScreen](../mobile/src/screens/OrdersScreen.js) requests the details of the selected receipt.
- [ManagerScreen](../mobile/src/screens/ManagerScreen.js) lists the owner’s restaurants and opens a menu editor for a selected restaurant.
- [ImageInput](../mobile/src/components/ImageInput.js) uses a browser file input on the web and Expo ImagePicker on native platforms.

The [API client](../mobile/src/services/api/client.js) attaches bearer tokens, handles JSON responses and cancels requests after ten seconds. [Run Expo](../mobile/README.md).
