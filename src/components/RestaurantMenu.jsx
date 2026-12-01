import { useEffect } from "react";

const RestaurantMenu = () => {
  useEffect(() => {
    console.log("RestaurantMenu component mounted");
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    console.log("Swiggy API fetch started");

    try {
      const response = await fetch(
        "YOUR_SWIGGY_MENU_API_URL"
      );

      console.log("Response received:", response);
      const data = await response.json();

      console.log("Swiggy menu data:", data);
    } catch (error) {
      console.error("API Error:", error);
    }
  };

  return (
    <div>
      <h1>Name of the Restaurant</h1>
      <h2>Menu</h2>
    </div>
  );
};

export default RestaurantMenu;