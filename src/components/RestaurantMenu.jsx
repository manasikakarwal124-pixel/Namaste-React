
import { useEffect,useState } from "react";

const RestaurantMenu = () => {
   const [resInfo,setResInfo]=useState(null);
  useEffect(() => {
    fetchMenu();
  }, []);


const fetchMenu = async () => {
  try {
    const url =
      "https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=20.00240&lng=73.79450&restaurantId=1335712&catalog_qa=undefined&query=Pizza&submitAction=ENTER&source=collection";

    console.log("FETCH STARTED");

    const response = await fetch(url);

    console.log("Response URL:", response.url);
    console.log("Response Type:", response.type);
    console.log("Status:", response.status);
    console.log("Redirected:", response.redirected);

    console.log(
      "Response Headers:",
      [...response.headers.entries()]
    );

    const text = await response.text();

    console.log("Response Length:", text.length);
    console.log("Response Body:", text);

    const resources = performance
      .getEntriesByType("resource")
      .filter(entry => entry.name.includes("swiggy.com"));

    console.log("Swiggy Resources:", resources);

  } catch (error) {
    console.error("Fetch Error:", error);
  }
};
const {name,cuisines,costForTwoMessage}=
resInfo?.cards[0]?.card?.card?.info?.name
  return (
    <div className="menu">
      <h1>{name}</h1>
      <h3>{cuisines}</h3>
      <h3>{costForTwoMessage}</h3>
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
