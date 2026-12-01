
import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import Body from "./components/Body";
import About from "./components/About";
import Error from "./components/Error";
import { createBrowserRouter,RouterProvider } from "react-router-dom";

import Footer from "./components/Footer";
// Header Component

// Restaurant Card Component


// Restaurant Data




// Footer Component


// App Layout
const AppLayout = () => {
  return (
    <div className="app">
      <Header />
      <Body />
      <About/>
      <contact/>
      <Footer />
    </div>
  );
};

const appRouter = createBrowserRouter([
  {
    path:"/",
    element:<AppLayout/>,
    children:[
  {
    path:"/About",
    element:<About/>
  },
  {
    path:"/contact",
    element:<contact/>,
  },
    ],
    errorElement:<Error/>,
  },

]);
// Rendering
const root = ReactDOM.createRoot(
  document.getElementById("root")
);

root.render(<RouterProvider router={appRouter} />);
