export const CDN_URL =
  "https://cdn.dribbble.com/userupload/49143783/file/e6d3d7dffa6e76553a3622aa27cc8830.jpg?resize=1024x768&vertical=center";

// Parcel replaces process.env.NODE_ENV at build time:
// "development" when you run parcel, "production" after parcel build
export const API_BASE =
  process.env.NODE_ENV === "development" ? "/swiggy" : "/api/swiggy";