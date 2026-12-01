import {  useEffect } from "react";
const RestaurantMenu=()=>{

    useEffect(()=>{
fetchMenu();
    },[]);
const fetchMenu=async()=>{
    const data=await fetch(
"corsproxy.io/https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=20.00240&lng=73.79450&restaurantId=1387202&catalog_qa=undefined&query=Biryani&submitAction=ENTER&source=collection"
);

const json = await data.json();
console.log(json);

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