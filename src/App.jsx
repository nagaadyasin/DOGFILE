import { useState } from "react";
import "./App.css";
function RandomDog() {
  const [dog, setDog] = useState([]);
  const fetchDog = async () => {
    try {
      const response = await fetch(
        " https://dog.ceo/api/breeds/image/random/10"
      );
      const data = await response.json();
      setDog(data.message);
    } catch (error) {
      console.error("error fetching dog image", error);
    }
    useE;
  };
  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "100px",
      }}
    >
      <h1>Random dog 🐶</h1>
      <button onClick={fetchDog}>show me a dog!</button>
      <div className="dog-container">
        {dog.map((dog, index) => (
          <img key={index} src={dog} alt="dog" width="100" 
          />
        ))}
      </div>
    </div>
  );
}

export default RandomDog;
