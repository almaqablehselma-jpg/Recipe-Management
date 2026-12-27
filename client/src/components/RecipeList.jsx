

import React from "react";

import RecipeCard from "./RecipeCard";

import "./RecipeList.css";

function RecipeList({ recipes, currentUserId, onEdit, onDelete }) {

  if (recipes.length === 0) {

    return (

      <p className="recipe-empty">

        No recipes found. Try another search.

      </p>

    );

  }

  return (

    <section className="recipe-grid" aria-label="Recipe list">

      {recipes.map((recipe) => {

        const ownerId =

          recipe.owner && typeof recipe.owner === "object"

            ? recipe.owner._id

            : recipe.owner;

        const canManage =

          currentUserId &&

          ownerId &&

          String(currentUserId) === String(ownerId);

        return (

          <RecipeCard

            key={recipe._id || recipe.id}

            recipe={recipe}

            canManage={Boolean(canManage)}

            onEdit={onEdit}

            onDelete={onDelete}

          />

        );

      })}

    </section>

  );

}

export default RecipeList;
