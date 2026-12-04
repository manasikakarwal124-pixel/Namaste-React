import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const RestaurantMenu = () => {
  const { resId } = useParams();
  const [resInfo, setResInfo] = useState(null);
  const [error, setError] = useState(null);

  

      const url =
        `/swiggy/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true` +
        `&lat=20.00240&lng=73.79450&restaurantId=${resId}&submitAction=ENTER`;



  // Restaurant details
  const info =
    resInfo?.cards?.find((c) => c?.card?.card?.info)?.card?.card?.info || {};
  const { name, cuisines, costForTwoMessage } = info;

  // Menu categories
  const regularCards =
    resInfo?.cards?.find((c) => c?.groupedCard)?.groupedCard?.cardGroupMap
      ?.REGULAR?.cards || [];

  const categories = regularCards.filter((c) => c?.card?.card?.itemCards);

  return (
    <div className="menu">
      <h1>{name}</h1>
      <h3>{cuisines?.join(", ")}</h3>
      <h3>{costForTwoMessage}</h3>

      <h2>Menu</h2>
      {categories.length === 0 && <p>No menu items found.</p>}

      {categories.map((cat) => (
        <div key={cat.card.card.title}>
          <h3>
            {cat.card.card.title} ({cat.card.card.itemCards.length})
          </h3>
          <ul>
            {cat.card.card.itemCards.map((item) => (
              <li key={item.card.info.id}>
                {item.card.info.name} - Rs.{" "}
                {(item.card.info.price || item.card.info.defaultPrice || 0) / 100}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default RestaurantMenu;