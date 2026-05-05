import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { SellPage } from "./pages/SellPage";
import { FavoritesPage } from "./pages/FavoritesPage";
import { MessagesPage } from "./pages/MessagesPage";
import { OrdersPage } from "./pages/OrdersPage";
import { ProfilePage } from "./pages/ProfilePage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: "sell", Component: SellPage },
      { path: "favorites", Component: FavoritesPage },
      { path: "messages", Component: MessagesPage },
      { path: "orders", Component: OrdersPage },
      { path: "profile", Component: ProfilePage },
    ],
  },
]);
