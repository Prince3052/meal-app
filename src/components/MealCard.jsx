import React from "react";

const MealCard = ({ meal }) => {
  const ingredients = [];

  for (let i = 1; i <= 20; i++) {
    if (meal[`strIngredient${i}`]) {
      ingredients.push(
        `${meal[`strIngredient${i}`]} - ${meal[`strMeasure${i}`]}`
      );
    } else break;
  }

  return (
    <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">

      {/* Image */}
      <img
        src={meal.strMealThumb}
        alt={meal.strMeal}
        className="w-full h-80 object-cover"
      />

      <div className="p-5">

        {/* Title */}
        <h2 className="text-2xl font-bold mb-2">
          {meal.strMeal}
        </h2>

        {/* Info */}
        <div className="flex gap-4 text-sm text-gray-600 mb-4">
          <span>🍽 {meal.strCategory}</span>
          <span>🌍 {meal.strArea}</span>
        </div>

        {/* Grid Layout */}
        <div className="grid md:grid-cols-2 gap-6">

          {/* Ingredients */}
          <div>
            <h3 className="font-semibold text-lg mb-2">
              Ingredients
            </h3>
            <ul className="list-disc pl-5 text-sm space-y-1">
              {ingredients.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Instructions */}
          <div>
            <h3 className="font-semibold text-lg mb-2">
              Instructions
            </h3>
            <p className="text-sm leading-relaxed max-h-60 overflow-y-auto">
              {meal.strInstructions}
            </p>
          </div>

        </div>

        {/* YouTube Video */}
        {meal.strYoutube && (
          <div className="mt-6">
            <h3 className="font-semibold text-lg mb-2">
              🎥 Recipe Video
            </h3>
            <iframe
              className="w-full h-64 rounded-lg"
              src={`https://www.youtube.com/embed/${meal.strYoutube.slice(-11)}`}
              title="recipe video"
              allowFullScreen
            ></iframe>
          </div>
        )}
      </div>
    </div>
  );
};

export default MealCard;