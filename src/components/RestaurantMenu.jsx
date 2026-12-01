
import { useEffect } from "react";

const RestaurantMenu = () => {

  useEffect(() => {
    fetchMenu();
  }, []);

const fetchMenu = async () => {
  try {
    console.log("1. fetchMenu started");

   const response = await fetch(
  "YOUR_SWIGGY_API_URL"
);

console.log("Requested URL:", response.url);
console.log("Response Type:", response.type);
console.log("Status:", response.status);

const resources = performance.getEntriesByType("resource");

const swiggyRequests = resources.filter((item) =>
  item.name.includes("swiggy.com")
);

console.log("Swiggy resource entries:", swiggyRequests);
    const text = await response.text();

    console.log("3. Response received:", text.length);

  } catch (error) {
    console.error("Fetch failed:", error);
  }
};

  return (
    <div>
      <h1>Name of the Restaurant</h1>
      <h2>Menu</h2>
      <ul>
        <li>Biryani</li>
        <li>Burger</li>
        <li>Diet Coke</li>
      </ul>
    </div>
  );
};

export default RestaurantMenu;
