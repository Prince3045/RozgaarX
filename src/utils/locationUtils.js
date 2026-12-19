/**
 * Detects browser GPS coordinates and reverse-geocodes a concise area/city label via OpenStreetMap Nominatim.
 */
export const detectCurrentLocation = () =>
  new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser.'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
          );
          const data = await res.json();
          const addr = data.address || {};
          const area = addr.suburb || addr.neighbourhood || addr.city_district || addr.town || addr.village || '';
          const city = addr.city || addr.state_district || addr.state || '';
          const shortName = [area, city].filter((part, idx, arr) => part && arr.indexOf(part) === idx).join(', ');
          resolve({
            location: shortName || data.display_name || `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`,
            displayName: data.display_name || shortName || `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`,
            latitude,
            longitude,
          });
        } catch (err) {
          console.warn('Reverse geocoding failed:', err);
          const fallback = `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
          resolve({
            location: fallback,
            displayName: fallback,
            latitude,
            longitude,
          });
        }
      },
      (error) => {
        reject(error);
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 }
    );
  });

/**
 * Forward-geocodes a typed city/area string into coordinates via OpenStreetMap Nominatim.
 */
export const geocodeAddress = async (address) => {
  const query = (address || '').trim();
  if (!query) return null;
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(query)}`
    );
    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) {
      return {
        latitude: parseFloat(data[0].lat),
        longitude: parseFloat(data[0].lon),
        displayName: data[0].display_name,
      };
    }
  } catch (err) {
    console.warn('Forward geocoding failed:', err);
  }
  return null;
};
