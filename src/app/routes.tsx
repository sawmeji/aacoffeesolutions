import { createBrowserRouter } from "react-router";
import { Layout } from "../components";
import {
  Home,
  Products,
  ProductDetail,
  Services,
  Wholesale,
  About,
  Contact,
  NotFound,
} from "../pages";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "products", Component: Products },
      { path: "products/:id", Component: ProductDetail },
      { path: "services", Component: Services },
      { path: "wholesale", Component: Wholesale },
      { path: "about", Component: About },
      { path: "contact", Component: Contact },
      { path: "*", Component: NotFound },
    ],
  },
]);
