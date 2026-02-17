import { useState, useEffect } from "react";
import cities from "./cities.json";
import Input from "./Input";
import "./Index.css";

function App() {
  const [value, setValue] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const newValue = event.target.value;
    setValue(newValue);

    if (
      newValue.length > 0 &&
      newValue[0] === newValue[0].toLowerCase() &&
      newValue[0] !== newValue[0].toUpperCase()
    ) {
      setError("⚠️ City names should start with a capital letter!");
    } else {
      setError("");
    }
  };

  useEffect(() => {
    if (value === "") {
      setSuggestion("");
      return;
    }

    const matchingCities = cities.filter((city) => city.startsWith(value));
    matchingCities.sort();

    setSuggestion(matchingCities.length > 0 ? matchingCities[0] : "");
  }, [value]);

  const showCity = () => {
    if (value === "") {
      return "No cities entered ";
    }

    if (suggestion) {
      return `📍 City : ${value}`;
    } else {
      return "No cities found ";
    }
  };

  const showCityClass = () => {
    if (value === "") {
      return "current-value empty";
    }

    if (suggestion) {
      return "current-value success";
    } else {
      return "current-value error";
    }
  };

  return (
    <div className="app-container">
      <h1>City Name Suggestion </h1>
      <Input
        handleChange={handleChange}
        hint={suggestion && suggestion.startsWith(value) ? suggestion : ""}
        value={value}
        error={error}
      />
      {error && <p className="error-message">{error}</p>}
      {/* <p className="current-value">
        📍 City : {suggestion ? value : "No cities Entered:("}
      </p> */}
      <p className={showCityClass()}>{showCity()}</p>
    </div>
  );
}

export default App;
