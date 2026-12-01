import {  useEffect } from "react";
const RestaurantMenu=()=>{

    useEffect(()=>{
fetchMenu();
    },[]);
const fetchMenu=async()=>{
    const data=await fetch
}
const data= data.json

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