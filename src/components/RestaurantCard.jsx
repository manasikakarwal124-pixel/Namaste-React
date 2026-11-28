const RestaurantCard = (props) => {
  const { resData } = props;

  const {
    name,
    cuisines,
    cloudinaryImageId,
    avgRating,
    deliveryTime,
    costForTwoString
  } = resData.data;

  return (
    <div className="res-card">
      <img
        className="res-logo"
        src={cloudinaryImageId}
        alt={name}
      />

      <h3>{name}</h3>

      <h4>{cuisines.join(", ")}</h4>

      <h4>⭐ {avgRating} stars</h4>

      <h4>{deliveryTime} minutes</h4>

      <h4>{costForTwoString}</h4>
    </div>
  );
};

export default RestaurantCard;