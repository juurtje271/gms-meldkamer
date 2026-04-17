export const geocode = (str = "") => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return {
    lat: 52 + (hash % 1000) / 10000,
    lng: 5 + (hash % 1000) / 10000
  };
};