import React from "react";
import { useWeather } from "../Context/Weather";

export default function Input() {
  const { searchCity, setSearchCity } = useWeather();

  return (
    <input
      className="input-field"
      type="text"
      placeholder="Enter city name"
      value={searchCity}
      onChange={(e) => setSearchCity(e.target.value)}
    />
  );
}
