import React, { createContext, useContext, useState } from "react";
import { getWeatherDataForCity, getWeatherDataForLocation } from "../api";

const WeatherContext = createContext();

export const useWeather = () => useContext(WeatherContext);

export const WeatherProvider = ({ children }) => {
  const [data, setData] = useState(null);
  const [searchCity, setSearchCity] = useState("");

  const fetchData = async () => {
    if (!searchCity) return;
    const response = await getWeatherDataForCity(searchCity);
    setData(response);
  };

  const fetchUserCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const { latitude, longitude } = position.coords;
      const response = await getWeatherDataForLocation(latitude, longitude);
      setData(response);
    });
  };

  return (
    <WeatherContext.Provider
      value={{ data, searchCity, setSearchCity, fetchData, fetchUserCurrentLocation }}
    >
      {children}
    </WeatherContext.Provider>
  );
};
