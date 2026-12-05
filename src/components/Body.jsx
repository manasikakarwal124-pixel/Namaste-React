import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_BASE } from "../utils/constants";
import Shimmer from "./Shimmer";
import useOnlineStatus from "../utils/useOnlineStatus";
import {
  BodyContainer,
  PageHeading,
  FilterContainer,
  SearchContainer,
  SearchInput,
  PrimaryButton,
  SecondaryButton,
  RestaurantCount,
  RestaurantGrid,
  RestaurantCard,
  RestaurantImage,
  CardDetails,
  RestaurantName,
  Cuisines,
  RestaurantInfo,
  Rating,
  AreaName,
  LoadMoreContainer,
  LoadMoreButton,
  Message,
  ErrorMessage,
  Hero,
  HeroText,
  HeroEyebrow,
  HeroTitle,
  HeroSub,
  HeroCTA,
  HeroImages,
  HeroCircle,
} from "./BodyStyles";

// ================= API AND LOGIC =================

const API_URL =
  `${API_BASE}/dapi/restaurants/list/v5?lat=18.5204&lng=73.8567&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING`;

const IMG_URL = "https://media-assets.swiggy.com/swiggy/image/upload/";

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
      restaurants.map((restaurant) => [restaurant.id, restaurant])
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

      const restaurants = removeDuplicates(extractRestaurants(json));

      setListOfRestaurants(restaurants);
      setFilteredRestaurants(restaurants);

      setNextOffset(json?.data?.pageOffset?.nextOffset || null);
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

      setNextOffset(json?.data?.pageOffset?.nextOffset || null);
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
    setFilteredRestaurants(applyFilter(listOfRestaurants, "top", ""));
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
          <PrimaryButton onClick={fetchData}>Retry</PrimaryButton>
        </LoadMoreContainer>
      </BodyContainer>
    );
  }

  // Main UI
  return (
    <BodyContainer>
      {/* Hero */}
      <Hero>
        <HeroText>
          <HeroEyebrow>🍽️ Fresh • Fast • Local</HeroEyebrow>
          <HeroTitle>
            Delicious food, <span>delivered</span> to your door
          </HeroTitle>
          <HeroSub>
            Discover the best restaurants in Pune and order your favourite
            meals in a few clicks.
          </HeroSub>
          <HeroCTA
            onClick={() =>
              document
                .getElementById("restaurants")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Order Now
          </HeroCTA>
        </HeroText>

        <HeroImages>
          {listOfRestaurants.slice(0, 3).map(
            (r, i) =>
              r.cloudinaryImageId && (
                <HeroCircle
                  key={r.id}
                  $i={i}
                  src={IMG_URL + r.cloudinaryImageId}
                  alt={r.name}
                />
              )
          )}
        </HeroImages>
      </Hero>

      <PageHeading>Our Menu</PageHeading>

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

          <PrimaryButton onClick={handleSearch}>Search</PrimaryButton>
        </SearchContainer>

        <SecondaryButton onClick={filterTopRatedRestaurants}>
          ⭐ Top Rated
        </SecondaryButton>

        <SecondaryButton onClick={showAllRestaurants}>
          Show All
        </SecondaryButton>
      </FilterContainer>

      {/* Restaurant Count */}
      <RestaurantCount id="restaurants">
        Restaurants Found: {filteredRestaurants.length}
      </RestaurantCount>

      {/* Restaurant Cards */}
      <RestaurantGrid>
        {filteredRestaurants.length === 0 ? (
          <Message>No restaurants found!</Message>
        ) : (
          filteredRestaurants.map((restaurant) => (
            <Link
              key={restaurant.id}
              to={"/restaurants/" + restaurant.id}
              style={{ textDecoration: "none", color: "inherit", display: "block" }}
            >
            <RestaurantCard>
              {restaurant.cloudinaryImageId && (
                <RestaurantImage
                  src={IMG_URL + restaurant.cloudinaryImageId}
                  alt={restaurant.name}
                />
              )}

              <CardDetails>
                <RestaurantName>{restaurant.name}</RestaurantName>

                <Cuisines>{restaurant.cuisines?.join(", ")}</Cuisines>

                <RestaurantInfo>
                  <Rating>⭐ {restaurant.avgRating || "New"}</Rating>

                  <AreaName>{restaurant.areaName}</AreaName>
                </RestaurantInfo>
              </CardDetails>
            </RestaurantCard>
            </Link>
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
            {loadingMore ? "Loading..." : "Load More Restaurants"}
          </LoadMoreButton>
        </LoadMoreContainer>
      )}

      {!nextOffset && <Message>No more restaurants available.</Message>}
    </BodyContainer>
  );
};

export default Body;