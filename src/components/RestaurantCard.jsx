
import styled from "styled-components";

// Main restaurant card
const Card = styled.div`
  width: 250px;
  padding: 15px;
  border-radius: 15px;
  background: white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  }
`;

const RestaurantImage = styled.img`
  width: 100%;
  height: 160px;
  object-fit: cover;
  border-radius: 10px;
`;

const RestaurantName = styled.h3`
  font-size: 18px;
  margin: 12px 0 8px;
  color: #222;
`;

const Cuisines = styled.p`
  font-size: 13px;
  color: #666;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const RestaurantInfo = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 12px;
`;

const Rating = styled.span`
  background: #267e3e;
  color: white;
  padding: 4px 7px;
  border-radius: 5px;
  font-size: 13px;
`;

const Area = styled.span`
  font-size: 12px;
  color: #666;
`;

const RestaurantCard = ({ resData }) => {
  const {
    name,
    cuisines,
    cloudinaryImageId,
    avgRating,
    areaName
  } = resData;

  return (
    <Card>
      <RestaurantImage
        src={
          "https://media-assets.swiggy.com/swiggy/image/upload/" +
          cloudinaryImageId
        }
        alt={name}
      />

      <RestaurantName>{name}</RestaurantName>

      <Cuisines>{cuisines?.join(", ")}</Cuisines>

      <RestaurantInfo>
        <Rating>⭐ {avgRating || "New"}</Rating>
        <Area>{areaName}</Area>
      </RestaurantInfo>
    </Card>
  );
};


//higher order componenets

export const withVegLabel = (RestaurantCard) => {
  return (props) => {
    return (
      <div className="relative">
        <label className="absolute bg-black text-white m-2 p-2 font-bold rounded">
          Pure Veg
        </label>
        {/* Pass all props down to the original card */}
        <RestaurantCard {...props} />
      </div>
    );
  };
};
export default RestaurantCard;
