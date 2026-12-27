

import React, { useCallback, useEffect, useMemo, useState } from "react";

import RecipeList from "../components/RecipeList";

import { apiRequest } from "../api";

import "./Homepage.css";

const emptyForm = {

  title: "",

  category: "",

  prepTime: "20",

  difficulty: "Easy",

  servings: "2",

  description: "",

  emoji: "🍽️",

  ingredientsText: "",

  instructionsText: "",

};

function HomePage({ user, authLoading }) {

  const [recipes, setRecipes] = useState([]);

  const [searchText, setSearchText] = useState("");

  const [sortBy, setSortBy] = useState("default");

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [saving, setSaving] = useState(false);

  const [formOpen, setFormOpen] = useState(false);

  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState(emptyForm);

  const loadRecipes = useCallback(async () => {

    setLoading(true);

    try {

      const data = await apiRequest("/api/recipes");

      setRecipes(Array.isArray(data) ? data : []);

      setError("");

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);

    }

  }, []);

  useEffect(() => {

    loadRecipes();

  }, [loadRecipes]);

  const visibleRecipes = useMemo(() => {

    const text = searchText.toLowerCase();

    return recipes

      .filter((recipe) =>

        (recipe.title || "").toLowerCase().includes(text) ||

        (recipe.category || "").toLowerCase().includes(text)

      )

      .sort((a, b) => {

        if (sortBy === "time-asc")

          return Number(a.prepTime) - Number(b.prepTime);

        if (sortBy === "time-desc")

          return Number(b.prepTime) - Number(a.prepTime);

        if (sortBy === "name")

          return (a.title || "").localeCompare(b.title || "");

        return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);

      });

  }, [recipes, searchText, sortBy]);

  function openAddForm() {

    setEditingId(null);

    setForm(emptyForm);

    setFormOpen(true);

  }

  function openEditForm(recipe) {

    setEditingId(recipe._id);

    setForm({

      title: recipe.title || "",

      category: recipe.category || "",

      prepTime: String(recipe.prepTime || 20),

      difficulty: recipe.difficulty || "Easy",

      servings: String(recipe.servings || 2),

      description: recipe.description || "",

      emoji: recipe.emoji || "🍽️",

      ingredientsText: (recipe.ingredients || []).join("\n"),

      instructionsText: (recipe.instructions || []).join("\n"),

    });

    setFormOpen(true);

  }

  function updateField(event) {

    const { name, value } = event.target;

    setForm((current) => ({ ...current, [name]: value }));

  }

  async function handleSave(event) {

    event.preventDefault();

    setSaving(true);

    setError("");

    const payload = {

      title: form.title.trim(),

      category: form.category.trim(),

      prepTime: Number(form.prepTime),

      difficulty: form.difficulty,

      servings: Number(form.servings),

      description: form.description.trim(),

      emoji: form.emoji.trim() || "🍽️",

      ingredients: form.ingredientsText

        .split("\n").map((item) => item.trim()).filter(Boolean),

      instructions: form.instructionsText

        .split("\n").map((item) => item.trim()).filter(Boolean),

    };

    try {

      if (editingId) {

        await apiRequest("/api/recipes/" + editingId, {

          method: "PUT",

          body: JSON.stringify(payload),

        });

      } else {

        await apiRequest("/api/recipes", {

          method: "POST",

          body: JSON.stringify(payload),

        });

      }

      setFormOpen(false);

      setEditingId(null);

      setForm(emptyForm);

      await loadRecipes();

    } catch (err) {

      setError(err.message);

    } finally {

      setSaving(false);

    }

  }

  async function handleDelete(recipe) {

    if (!window.confirm("Delete " + recipe.title + "?")) return;

    try {

      await apiRequest("/api/recipes/" + recipe._id, {

        method: "DELETE",

      });

      await loadRecipes();

    } catch (err) {

      setError(err.message);

    }

  }

  return (

    <main className="home-page">

      <h1>Discover Recipes</h1>

      <p>Explore delicious recipes for every occasion.</p>

      <div className="recipe-toolbar">

        <input

          type="text"

          placeholder="Search by name or category..."

          value={searchText}

          onChange={(e) => setSearchText(e.target.value)}

        />

        <select

          value={sortBy}

          onChange={(e) => setSortBy(e.target.value)}

        >

          <option value="default">Sort: Newest</option>

          <option value="time-asc">Prep time: Low to High</option>

          <option value="time-desc">Prep time: High to Low</option>

          <option value="name">Name: A to Z</option>

        </select>

        {!authLoading && user && (

          <button

            className="recipe-primary-button"

            type="button"

            onClick={openAddForm}

          >

            + Add Recipe

          </button>

        )}

        {!authLoading && !user && (

          <a className="recipe-primary-button" href="#/login">

            Login to add a recipe

          </a>

        )}

      </div>

      {error && (

        <p className="recipe-status recipe-status--error">

          {error}

        </p>

      )}

      {loading ? (

        <p>Loading recipes from server...</p>

      ) : (

        <RecipeList

          recipes={visibleRecipes}

          currentUserId={user?.id || user?._id}

          onEdit={openEditForm}

          onDelete={handleDelete}

        />

      )}

      {formOpen && (

        <div className="recipe-modal-backdrop">

          <section className="recipe-modal">

            <h2>{editingId ? "Edit Recipe" : "Add Recipe"}</h2>

            <form className="recipe-form" onSubmit={handleSave}>

              <label>

                Recipe Name

                <input name="title" value={form.title}

                  onChange={updateField} required />

              </label>

              <label>

                Category

                <input name="category" value={form.category}

                  onChange={updateField} required />

              </label>

              <label>

                Preparation Time

                <input name="prepTime" type="number" min="1"

                  value={form.prepTime} onChange={updateField} required />

              </label>

              <label>

                Servings

                <input name="servings" type="number" min="1"

                  value={form.servings} onChange={updateField} required />

              </label>

              <label>

                Difficulty

                <select name="difficulty" value={form.difficulty}

                  onChange={updateField}>

                  <option>Easy</option>

                  <option>Medium</option>

                  <option>Hard</option>

                </select>

              </label>

              <label>

                Description

                <textarea name="description" value={form.description}

                  onChange={updateField} required />

              </label>

              <label>

                Ingredients (one per line)

                <textarea name="ingredientsText"

                  value={form.ingredientsText}

                  onChange={updateField} required />

              </label>

              <label>

                Instructions (one step per line)

                <textarea name="instructionsText"

                  value={form.instructionsText}

                  onChange={updateField} required />

              </label>

              <div className="recipe-form__actions">

                <button type="button"

                  className="recipe-secondary-button"

                  onClick={() => setFormOpen(false)}>

                  Cancel

                </button>

                <button type="submit"

                  className="recipe-primary-button"

                  disabled={saving}>

                  {saving ? "Saving..." :

                    editingId ? "Save Changes" : "Add Recipe"}

                </button>

              </div>

            </form>

          </section>

        </div>

      )}

    </main>

  );

}

export default HomePage;
