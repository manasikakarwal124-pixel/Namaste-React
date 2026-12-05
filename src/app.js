import React, { lazy, Suspense } from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import styled, { keyframes } from "styled-components";

import Header from "./components/Header";
import Body from "./components/Body";
import { CartProvider } from "./utils/CartContext";

// keep your own CSS import line here, e.g. import "../index.css";

const Grocery = lazy(() => import("./components/Grocery"));
const Cart = lazy(() => import("./components/Cart"));
const RestaurantMenu = lazy(() => import("./components/RestaurantMenu"));
const About = lazy(() => import("./components/About"));
const Contact = lazy(() => import("./components/Contact"));

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

const Loader = styled.div`
  display: flex;
  justify-content: center;
  padding: 90px 0;

  div {
    width: 52px;
    height: 52px;
    border-radius: 50%;
    border: 6px solid #e4ebd0;
    border-top-color: #f08a4b;
    animation: ${spin} 0.9s linear infinite;
  }
`;

const PageLoader = () => (
  <Loader>
    <div />
  </Loader>
);

const AppLayout = () => (
  <CartProvider>
    <Header />
    <Suspense fallback={<PageLoader />}>
      <Outlet />
    </Suspense>
  </CartProvider>
);

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { path: "/", element: <Body /> },
      { path: "/about", element: <About /> },
      { path: "/contact", element: <Contact /> },
      { path: "/grocery", element: <Grocery /> },
      { path: "/cart", element: <Cart /> },
      { path: "/restaurants/:resId", element: <RestaurantMenu /> },
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={appRouter} />);