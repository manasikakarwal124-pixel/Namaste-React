import {  useEffect } from "react";
const RestaurantMenu=()=>{
useEffect(()=>{
fetchMenu();
    },[]);
const fetchMenu = async () => {
  try {
    const data = await fetch(
      "https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=20.00240&lng=73.79450&restaurantId=1335712&catalog_qa=undefined&query=Pizza&submitAction=ENTER&source=collection"
    );

    console.log("Status:", data.status);
    console.log("Response OK:", data.ok);
    console.log("Content Type:", data.headers.get("content-type"));

    const text = await data.text();

    console.log("API Response:", text);

    if (!data.ok) {
      throw new Error(`HTTP Error: ${data.status}`);
    }

    if (!text) {
      throw new Error("API returned an empty response");
    }

    const json = JSON.parse(text);
    console.log("Parsed JSON:", json);

  } catch (error) {
    console.error("Fetch Error:", error);
  }
};
    return(
<div>
    <h1>Name of the Restaurant</h1>
    <h2>Menu</h2>
    <ul>
        <li>biryani</li>
        <li>burger</li>
        <li>diet coke</li>
    </ul>

</div>
    );
};
export default RestaurantMenu;