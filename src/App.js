import React, { useState } from "react";
import MealCard from "./components/MealCard";

function App() {
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(false);

  const getMeal = async () => {
    setLoading(true);

    try {
      const res = await fetch(
        "https://www.themealdb.com/api/json/v1/1/random.php"
      );
      const data = await res.json();
      setMeal(data.meals[0]);
    } catch (error) {
      alert("Error fetching meal");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <div className="bg-white shadow-md p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-red-500">
          🍽 Food Explorer
        </h1>

        <button
          onClick={getMeal}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
        >
          Random Meal
        </button>
      </div>

      {/* Content */}
      <div className="p-5">

        {loading && (
          <p className="text-center text-lg">Loading... 🍳</p>
        )}

        {!meal && !loading && (
          <p className="text-center text-gray-500">
            Click "Random Meal" to explore recipes 🍔
          </p>
        )}

        {meal && <MealCard meal={meal} />}
      </div>
    </div>
  );
}

export default App;