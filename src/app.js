
import React ,{lazy}from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import Body from "./components/Body";
import About from "./components/About";
import Error from "./components/Error";
import Contact from "./components/Contact";
import { Link } from "react-router-dom";
import { createBrowserRouter,Outlet,RouterProvider } from "react-router-dom";
import RestaurantMenu from "./components/RestaurantMenu";
import Footer from "./components/Footer";
//import Grocery from "./components/Grocery";
// Header Component

// Restaurant Card Component


// Restaurant Data




// Footer Component
const Grocery=lazy(()=>import());

// App Layout
const AppLayout = () => {
  return (
    <div className="app">
      <Header />
      <Outlet/>
    </div>
  );
};

const appRouter = createBrowserRouter([
  {
    path:"/",
    element:<AppLayout/>,
    children:[
      {
        path:"/",
        element:<Body/>,
      },
  {
    path:"/About",
    element:<About/>
  },
  {
    path:"/contact",
    element:<Contact/>,
  },
  {
    path:"/restaurants/:resId",
    element:<RestaurantMenu/>
  },
   {
    path:"/grocery",
    element:<Grocery/>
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
