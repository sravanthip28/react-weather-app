import "./Weather.css";
import search_icon from "../assets/search.png";
import clear_icon from "../assets/clear.png";
import cloud_icon from "../assets/cloud.png";
import drizzle_icon from "../assets/drizzle.png";
import humidity_icon from "../assets/humidity.png";
import rain_icon from "../assets/rain.png";
import snow_icon from "../assets/snow.png";
import wind_icon from "../assets/wind.png";
import { useEffect, useRef, useState } from "react";

type WeatherData = {
  humidity: number;
  windSpeed: number;
  temp: number;
  location: string;
  icon: string;
  feelsLike: number;
};

const Weather = () => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const allIcons: Record<string, string> = {
    "01d": clear_icon,
    "01n": clear_icon,
    "02d": cloud_icon,
    "02n": clear_icon,
    "03d": cloud_icon,
    "03n": cloud_icon,
    "04d": drizzle_icon,
    "04n": drizzle_icon,
    "09d": rain_icon,
    "09n": rain_icon,
    "10d": rain_icon,
    "10n": rain_icon,
    "11d": rain_icon,
    "11n": rain_icon,
    "13d": snow_icon,
    "13n": snow_icon,
    "50d": snow_icon,
    "50n": snow_icon,
  };
  const search = async (city: string) => {
    if(city === ""){
      alert("Enter city name");
      return;
    }
    try {
      const apikey = import.meta.env.VITE_APP_ID;
      if (!apikey) {
        console.error("VITE_APP_ID is missing. Please check");
        return;
      }
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=imperial`;
      const response = await fetch(url);
      const data = await response.json();
      console.log(data);
      if (!response.ok) {
        console.error("Api error");
         setWeatherData(null);
        return;
      }
      const iconCode = data?.weather?.[0]?.icon;
      const icon = allIcons[iconCode] ?? clear_icon;
      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temp: Math.floor(data.main.temp),
        location: data.name,
        icon,
        feelsLike:Math.floor(data.main.feels_like)
      });
    } catch (error) {
      console.log(error);
      setWeatherData(null);
    }
  };

  useEffect(() => {
    search("New York");
  }, []);

  return (
    <div className="Weather">
      <div className="search-bar">
        <input ref={inputRef} type="text" placeholder="Search" />
        <img
          src={search_icon}
          alt="search"
          onClick={() => {
            if (inputRef.current) {
              search(inputRef.current.value);
            }
          }}
        />
      </div>
      {/* <p className="curr-weather">Current weather</p> */}
      <img src={weatherData?.icon} alt="" className="weather-icon" />
      <p className="curr-weather">Feels like {weatherData ? `${weatherData.feelsLike} °F` : "--"}</p>
      <p className="temparature">
        {weatherData ? `${weatherData.temp} °F` : "--"}
      </p>
      <p className="location">{weatherData?.location ?? "Search a city"}</p>
      <div className="weather-data">
        <div className="col">
          <img src={humidity_icon} alt="" />
          <div>
            <p>{weatherData ? `${weatherData.humidity} %` : "--"}</p>
            <span>Humidity</span>
          </div>
        </div>
        <div className="col">
          <img src={wind_icon} alt="" />
          <div>
            <p>{weatherData ? `${weatherData.windSpeed} mph` : "--"}</p>
            <span>Wind Speed</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Weather;
