
import React, { useEffect, useState } from "react";
import styled from "styled-components";

import Shimmer from "./Shimmer";
import useOnlineStatus from "../utils/useOnlineStatus";
import Shimmer from "./Shimmer";
// ================= STYLED COMPONENTS =================

// Main Container
const BodyContainer = styled.div`
  width: 100%;
  padding: 20px 0;
`;

// Heading
const PageHeading = styled.h2`
  font-size: 28px;
  font-weight: 800;
  color: #282c3f;
  margin-bottom: 25px;

  @media (max-width: 600px) {
    font-size: 23px;
  }
`;

// Search and Filter Section
const FilterContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
  margin-bottom: 30px;

  @media (max-width: 650px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

const SearchContainer = styled.div`
  display: flex;
  gap: 10px;
  flex: 1;
  max-width: 500px;

  @media (max-width: 650px) {
    max-width: 100%;
  }
`;

const SearchInput = styled.input`
  flex: 1;
  min-width: 0;
  padding: 13px 16px;
  border: 1px solid #d4d5d9;
  border-radius: 10px;
  outline: none;
  font-size: 15px;
  transition: 0.3s;

  &:focus {
    border-color: #fc8019;
    box-shadow: 0 0 0 3px rgba(252, 128, 25, 0.12);
  }
`;

const PrimaryButton = styled.button`
  padding: 12px 22px;
  background: #fc8019;
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 700;
  transition: 0.3s;

  &:hover {
    background: #e66d0c;
    transform: translateY(-2px);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

const SecondaryButton = styled.button`
  padding: 12px 20px;
  background: white;
  color: #3d4152;
  border: 1px solid #d4d5d9;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  transition: 0.3s;

  &:hover {
    border-color: #fc8019;
    color: #fc8019;
    transform: translateY(-2px);
  }
`;

// Restaurant Count
const RestaurantCount = styled.h3`
  font-size: 20px;
  color: #282c3f;
  margin-bottom: 22px;
  font-weight: 700;
`;

// Restaurant Grid
const RestaurantGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 25px;

  @media (max-width: 850px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 550px) {
    grid-template-columns: 1fr;
  }
`;

// Restaurant Card
const RestaurantCard = styled.div`
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 3px 15px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-7px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.14);
  }
`;

// Restaurant Image
const RestaurantImage = styled.img`
  width: 100%;
  height: 190px;
  object-fit: cover;
  display: block;
`;

// Card Details
const CardDetails = styled.div`
  padding: 17px;
`;

const RestaurantName = styled.h3`
  font-size: 19px;
  font-weight: 750;
  color: #282c3f;
  margin-bottom: 9px;

  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const Cuisines = styled.p`
  font-size: 13px;
  color: #686b78;
  margin-bottom: 15px;
  line-height: 1.5;

  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const RestaurantInfo = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
`;

const Rating = styled.span`
  background: #48c479;
  color: white;
  padding: 5px 9px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
`;

const AreaName = styled.span`
  color: #686b78;
  font-size: 12px;
  text-align: right;
`;

// Load More Section
const LoadMoreContainer = styled.div`
  display: flex;
  justify-content: center;
  padding: 35px 0;
`;

const LoadMoreButton = styled(PrimaryButton)`
  padding: 14px 30px;
  font-size: 15px;
`;

// Messages
const Message = styled.h3`
  text-align: center;
  color: #686b78;
  padding: 35px 10px;
`;

const ErrorMessage = styled.h2`
  color: #dc2626;
  text-align: center;
  padding: 30px 10px;
`;

// ================= API AND LOGIC =================

const API_URL =
  "https://www.swiggy.com/dapi/restaurants/list/v5?lat=18.5204&lng=73.8567&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING";

// Extract restaurants from API response
const extractRestaurants = (json) => {
  const cards = json?.data?.cards || [];

  const restaurants = cards.flatMap((entry) => {
    const card = entry?.card?.card;

    const fromGrid =
      card?.gridElements?.infoWithStyle?.restaurants?.map(
        (r) => r?.info
      ) || [];

    const fromDirectList =
      card?.restaurants?.map((r) => r?.info || r) || [];

    return [...fromGrid, ...fromDirectList];
  });

  return restaurants.filter((restaurant) => restaurant?.id);
};

// Remove duplicate restaurant IDs
const removeDuplicates = (restaurants) => {
  return Array.from(
    new Map(
      restaurants.map((restaurant) => [
        restaurant.id,
        restaurant,
      ])
    ).values()
  );
};

// ================= BODY COMPONENT =================

const Body = () => {
  const [listOfRestaurants, setListOfRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);

  const [searchText, setSearchText] = useState("");

  const [nextOffset, setNextOffset] = useState(null);

  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  const [error, setError] = useState("");

  const [activeFilter, setActiveFilter] = useState("all");

  const onlineStatus = useOnlineStatus();

  // Fetch first batch
  useEffect(() => {
    fetchData();
  }, []);

  // Apply search and filters
  const applyFilter = (restaurants, filter, search) => {
    if (filter === "top") {
      return restaurants.filter(
        (restaurant) => Number(restaurant.avgRating) > 4
      );
    }

    if (filter === "search") {
      const query = search.trim().toLowerCase();

      return restaurants.filter((restaurant) =>
        restaurant.name?.toLowerCase().includes(query)
      );
    }

    return restaurants;
  };

  // Fetch first page
  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      const json = await response.json();

      const restaurants = removeDuplicates(
        extractRestaurants(json)
      );

      setListOfRestaurants(restaurants);
      setFilteredRestaurants(restaurants);

      setNextOffset(
        json?.data?.pageOffset?.nextOffset || null
      );

      console.log("First batch:", restaurants.length);
      console.log(
        "Next offset:",
        json?.data?.pageOffset?.nextOffset
      );
    } catch (err) {
      console.error("Error fetching restaurants:", err);
      setError("Unable to load restaurants. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch next batch
  const loadMoreRestaurants = async () => {
    if (!nextOffset || loadingMore) return;

    try {
      setLoadingMore(true);

      const response = await fetch(
        `${API_URL}&offset=${encodeURIComponent(nextOffset)}`
      );

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      const json = await response.json();

      const newRestaurants = extractRestaurants(json);

      const updatedRestaurants = removeDuplicates([
        ...listOfRestaurants,
        ...newRestaurants,
      ]);

      setListOfRestaurants(updatedRestaurants);

      setFilteredRestaurants(
        applyFilter(updatedRestaurants, activeFilter, searchText)
      );

      setNextOffset(
        json?.data?.pageOffset?.nextOffset || null
      );

      console.log(
        "New restaurants received:",
        newRestaurants.length
      );

      console.log(
        "Total unique restaurants:",
        updatedRestaurants.length
      );
    } catch (err) {
      console.error("Load more error:", err);
      alert("Unable to load more restaurants. Please try again.");
    } finally {
      setLoadingMore(false);
    }
  };

  // Top rated filter
  const filterTopRatedRestaurants = () => {
    setActiveFilter("top");
    setSearchText("");

    setFilteredRestaurants(
      applyFilter(listOfRestaurants, "top", "")
    );
  };

  // Search restaurants
  const handleSearch = () => {
    setActiveFilter("search");

    setFilteredRestaurants(
      applyFilter(listOfRestaurants, "search", searchText)
    );
  };

  // Show all restaurants
  const showAllRestaurants = () => {
    setActiveFilter("all");
    setSearchText("");
    setFilteredRestaurants(listOfRestaurants);
  };

  // Offline condition
  if (onlineStatus === false) {
    return (
      <Message>
        Looks like you are offline!! Please check your internet connection.
      </Message>
    );
  }

  // Loading condition
  if (loading) {
    return (
      <BodyContainer>
        <Shimmer count={8} />
      </BodyContainer>
    );
  }

  // Error condition
  if (error) {
    return (
      <BodyContainer>
        <ErrorMessage>{error}</ErrorMessage>

        <LoadMoreContainer>
          <PrimaryButton onClick={fetchData}>
            Retry
          </PrimaryButton>
        </LoadMoreContainer>
      </BodyContainer>
    );
  }

  // Main UI
  return (
    <BodyContainer>
      <PageHeading>
        Discover the best food near you
      </PageHeading>

      {/* Search and Filters */}
      <FilterContainer>
        <SearchContainer>
          <SearchInput
            type="text"
            placeholder="Search restaurants..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSearch();
            }}
          />

          <PrimaryButton onClick={handleSearch}>
            Search
          </PrimaryButton>
        </SearchContainer>

        <SecondaryButton onClick={filterTopRatedRestaurants}>
          ⭐ Top Rated
        </SecondaryButton>

        <SecondaryButton onClick={showAllRestaurants}>
          Show All
        </SecondaryButton>
      </FilterContainer>

      {/* Restaurant Count */}
      <RestaurantCount>
        Restaurants Found: {filteredRestaurants.length}
      </RestaurantCount>

      {/* Restaurant Cards */}
      <RestaurantGrid>
        {filteredRestaurants.length === 0 ? (
          <Message>No restaurants found!</Message>
        ) : (
          filteredRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id}>
              {restaurant.cloudinaryImageId && (
                <RestaurantImage
                  src={
                    "https://media-assets.swiggy.com/swiggy/image/upload/" +
                    restaurant.cloudinaryImageId
                  }
                  alt={restaurant.name}
                />
              )}

              <CardDetails>
                <RestaurantName>
                  {restaurant.name}
                </RestaurantName>

                <Cuisines>
                  {restaurant.cuisines?.join(", ")}
                </Cuisines>

                <RestaurantInfo>
                  <Rating>
                    ⭐ {restaurant.avgRating || "New"}
                  </Rating>

                  <AreaName>
                    {restaurant.areaName}
                  </AreaName>
                </RestaurantInfo>
              </CardDetails>
            </RestaurantCard>
          ))
        )}
      </RestaurantGrid>

      {/* Load More */}
      {nextOffset && (
        <LoadMoreContainer>
          <LoadMoreButton
            onClick={loadMoreRestaurants}
            disabled={loadingMore}
          >
            {loadingMore
              ? "Loading..."
              : "Load More Restaurants"}
          </LoadMoreButton>
        </LoadMoreContainer>
      )}

      {!nextOffset && (
        <Message>
          No more restaurants available.
        </Message>
      )}
    </BodyContainer>
  );
};

export default Body;
