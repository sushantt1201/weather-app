const baseURL = "https://api.weatherapi.com/v1/current.json?key=58a62ba82e944458aaf55312251211";

export const getWeatherDataForCity = async (city) => {
  const response = await fetch(`${baseURL}&q=${city}&aqi=no`);
  return await response.json();
};

export const getWeatherDataForLocation = async (lat, lon) => {
  const response = await fetch(`${baseURL}&q=${lat},${lon}&aqi=no`);
  return await response.json();
};
