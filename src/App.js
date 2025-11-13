import React, { useEffect } from "react";
import "./App.css";
import Button from "./Components/Button";
import Card from "./Components/Card";
import Input from "./Components/Input";
import { useWeather } from "./Context/Weather";

function App() {
  const weather = useWeather();

  useEffect(() => {
    weather.fetchUserCurrentLocation();
  }, []);

  return (
    <div className="App">
      <h1>Real-Time Weather Data</h1>
      <Input />
      <Button onClick={weather.fetchData} value="Search" />
      <Button onClick={weather.fetchUserCurrentLocation} value="Refresh" />
      <Card />
      
    </div>
  );
}

export default App;
