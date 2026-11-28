
import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import Body from "./components/Body";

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
      <Footer />
    </div>
  );
};

// Rendering
const root = ReactDOM.createRoot(
  document.getElementById("root")
);

root.render(<AppLayout />);
