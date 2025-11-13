import React from "react";
import { useWeather } from "../Context/Weather";

export default function Card() {
  const { data } = useWeather();

  if (!data) return null;

  return (
    <div className="card">
      <h2>{data.location?.name}</h2>
      <p>{data.location?.region}, {data.location?.country}</p>
      <h3>{data.current?.temp_c}°C</h3>
      <p>{data.current?.condition?.text}</p>
      <p>Humidity: {data.current?.humidity}%</p>
      <p>Wind: {data.current?.wind_kph} kph</p>
    </div>
  );
}
