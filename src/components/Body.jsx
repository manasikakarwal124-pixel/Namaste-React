
import React, { useEffect, useState } from "react";
import Shimmer from "./Shimmer";
import useOnlineStatus from "../utils/useOnlineStatus";

const API_URL =
  "https://www.swiggy.com/dapi/restaurants/list/v5?lat=18.5204&lng=73.8567&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING";

// Extract restaurants from API response
const extractRestaurants = (json) => {
  const cards = json?.data?.cards || [];

  const restaurants = cards.flatMap((entry) => {
    const card = entry?.card?.card;

    const fromGrid =
      card?.gridElements?.infoWithStyle?.restaurants?.map((r) => r?.info) || [];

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

const Body = () => {
  // All restaurants
  const [listOfRestaurants, setListOfRestaurants] = useState([]);

  // Restaurants displayed on screen
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);

  // Search input
  const [searchText, setSearchText] = useState("");

  // Pagination cursor
  const [nextOffset, setNextOffset] = useState(null);

  // Loading states
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  // Error state
  const [error, setError] = useState("");

  // Current filter
  const [activeFilter, setActiveFilter] = useState("all");

  // Custom Hook - ALWAYS call before conditional returns
  const onlineStatus = useOnlineStatus();

  // Fetch first batch when component loads
  useEffect(() => {
    fetchData();
  }, []);

  // Apply current search or filter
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

      // Save next page cursor
      setNextOffset(json?.data?.pageOffset?.nextOffset || null);

      console.log("First batch:", restaurants.length);
      console.log("Next offset:", json?.data?.pageOffset?.nextOffset);
    } catch (err) {
      console.error("Error fetching restaurants:", err);
      setError("Unable to load restaurants. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch next batch of restaurants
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

      // Combine old and new restaurants
      const updatedRestaurants = removeDuplicates([
        ...listOfRestaurants,
        ...newRestaurants,
      ]);

      setListOfRestaurants(updatedRestaurants);

      // Preserve the current search/filter
      setFilteredRestaurants(
        applyFilter(updatedRestaurants, activeFilter, searchText)
      );

      // Save next cursor
      setNextOffset(json?.data?.pageOffset?.nextOffset || null);

      console.log("New restaurants received:", newRestaurants.length);
      console.log("Total unique restaurants:", updatedRestaurants.length);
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

  // Online/offline condition
  if (onlineStatus === false) {
    return (
      <h1>
        Looks like you are offline!! Please check your internet connection.
      </h1>
    );
  }

  // Loading condition
  if (loading) {
    return (
      <div className="body">
        <Shimmer count={8} />
      </div>
    );
  }

  // Error condition
  if (error) {
    return (
      <div className="body">
        <h2>{error}</h2>
        <button onClick={fetchData}>Retry</button>
      </div>
    );
  }

  return (
    <div className="body">

      {/* Search and Filter */}
      <div className="filter">
        <div className="search">
          <input
            type="text"
            placeholder="Search restaurants..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSearch();
            }}
          />

          <button onClick={handleSearch}>Search</button>
        </div>

        <button onClick={filterTopRatedRestaurants}>
          Top Rated Restaurants
        </button>

        <button onClick={showAllRestaurants}>Show All</button>
      </div>

      {/* Restaurant Count */}
      <h3>Restaurants Found: {filteredRestaurants.length}</h3>

      {/* Restaurant Cards */}
      <div className="res-container">
        {filteredRestaurants.length === 0 ? (
          <h3>No restaurants found!</h3>
        ) : (
          filteredRestaurants.map((restaurant) => (
            <div
              key={restaurant.id}
              className="restaurant-card"
              style={{
                backgroundColor: "#f0f0f0",
                width: "250px",
                padding: "15px",
                borderRadius: "12px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
                transition: "transform 0.2s ease",
              }}
            >
              {/* Restaurant Image */}
              {restaurant.cloudinaryImageId && (
                <img
                  src={
                    "https://media-assets.swiggy.com/swiggy/image/upload/" +
                    restaurant.cloudinaryImageId
                  }
                  alt={restaurant.name}
                  style={{
                    width: "100%",
                    height: "150px",
                    objectFit: "cover",
                    borderRadius: "8px",
                    marginBottom: "12px",
                  }}
                />
              )}

              {/* Restaurant Name */}
              <h3
                style={{
                  fontSize: "18px",
                  margin: "0 0 8px 0",
                  color: "#333",
                }}
              >
                {restaurant.name}
              </h3>

              {/* Cuisines */}
              <p
                style={{
                  fontSize: "13px",
                  color: "#666",
                  margin: "0 0 6px 0",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {restaurant.cuisines?.join(", ")}
              </p>

              {/* Rating and Area */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: "10px",
                  fontSize: "14px",
                  fontWeight: "bold",
                }}
              >
                <span
                  style={{
                    backgroundColor: "#48c479",
                    color: "#fff",
                    padding: "2px 6px",
                    borderRadius: "4px",
                    fontSize: "12px",
                  }}
                >
                  ⭐ {restaurant.avgRating || "New"}
                </span>

                <span
                  style={{
                    color: "#555",
                    fontSize: "13px",
                  }}
                >
                  {restaurant.areaName}
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Load More Button */}
      {nextOffset && (
        <div style={{ textAlign: "center", padding: "30px" }}>
          <button
            onClick={loadMoreRestaurants}
            disabled={loadingMore}
            style={{
              padding: "12px 30px",
              backgroundColor: "#fc8019",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontSize: "16px",
              cursor: "pointer",
            }}
          >
            {loadingMore ? "Loading..." : "Load More Restaurants"}
          </button>
        </div>
      )}

      {!nextOffset && (
        <h3 style={{ textAlign: "center" }}>
          No more restaurants available.
        </h3>
      )}
    </div>
  );
};

export default Body;
