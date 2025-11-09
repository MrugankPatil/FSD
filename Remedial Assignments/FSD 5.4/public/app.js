const API = '/api/recipes';

async function fetchRecipes() {
  const res = await fetch(API);
  const recipes = await res.json();
  const list = document.getElementById('recipeList');
  list.innerHTML = '';
  recipes.forEach(r => {
    const div = document.createElement('div');
    div.className = 'recipe';
    div.innerHTML = `
      <h3>${r.title}</h3>
      <p><b>Ingredients:</b> ${r.ingredients}</p>
      <p><b>Instructions:</b> ${r.instructions}</p>
      <button onclick="deleteRecipe('${r._id}')">Delete</button>
    `;
    list.appendChild(div);
  });
}

document.getElementById('recipeForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const recipe = {
    title: title.value,
    ingredients: ingredients.value,
    instructions: instructions.value
  };
  await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(recipe)
  });
  e.target.reset();
  fetchRecipes();
});

async function deleteRecipe(id) {
  await fetch(`${API}/${id}`, { method: 'DELETE' });
  fetchRecipes();
}

fetchRecipes();
