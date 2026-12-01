
import { useEffect } from "react";

const RestaurantMenu = () => {

  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    try {
      const response = await fetch(
        "https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=20.00240&lng=73.79450&restaurantId=1335712&catalog_qa=undefined&query=Pizza&submitAction=ENTER&source=collection"
      );

      console.log("Status:", response.status);
      console.log("Content Type:", response.headers.get("content-type"));

      const text = await response.text();

      console.log("Response length:", text.length);
      console.log("Response:", text.slice(0, 500));

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      if (!text.trim()) {
        throw new Error("Swiggy returned an empty response");
      }

      const json = JSON.parse(text);

      console.log("Restaurant Menu:", json);

    } catch (error) {
      console.error("Menu Fetch Error:", error);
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
