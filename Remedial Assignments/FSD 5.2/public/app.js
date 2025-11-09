const API = '/api/products';
const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const newBtn = document.getElementById('newBtn');

const modal = document.getElementById('modal');
const productForm = document.getElementById('productForm');
const modalTitle = document.getElementById('modalTitle');
const cancelBtn = document.getElementById('cancelBtn');

const idFld = document.getElementById('productId');
const nameFld = document.getElementById('name');
const descFld = document.getElementById('description');
const priceFld = document.getElementById('price');
const imageFld = document.getElementById('image');
const categoryFld = document.getElementById('category');

let productsCache = [];

// Helpers
function showModal(edit=false) {
  modalTitle.textContent = edit ? 'Edit Product' : 'Add Product';
  modal.classList.remove('hidden');
}
function hideModal() {
  modal.classList.add('hidden');
  productForm.reset();
  idFld.value = '';
}
function renderProducts(list) {
  productsGrid.innerHTML = list.map(p => `
    <div class="card" data-id="${p._id}">
      <img src="${p.image || 'https://via.placeholder.com/400x250?text=No+Image'}" alt="${escapeHtml(p.name)}"/>
      <h3>${escapeHtml(p.name)}</h3>
      <div class="price">$${Number(p.price).toFixed(2)}</div>
      <div class="desc">${escapeHtml(p.description || '')}</div>
      <div class="actions">
        <button onclick="onEdit('${p._id}')">Edit</button>
        <button onclick="onView('${p._id}')">View</button>
        <button onclick="onDelete('${p._1 || p._id}')">Delete</button>
      </div>
    </div>
  `).join('');
}

function escapeHtml(str='') {
  return String(str).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
}

// Fetch
async function fetchProducts(q='') {
  try {
    const url = q ? `${API}?q=${encodeURIComponent(q)}` : API;
    const res = await fetch(url);
    productsCache = await res.json();
    renderProducts(productsCache);
  } catch (err) {
    console.error('Error fetching products', err);
    productsGrid.innerHTML = '<p style="color:red">Failed to load products.</p>';
  }
}

// Create / Update
productForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    name: nameFld.value.trim(),
    description: descFld.value.trim(),
    price: parseFloat(priceFld.value) || 0,
    image: imageFld.value.trim(),
    category: categoryFld.value.trim() || 'General'
  };
  try {
    if (idFld.value) {
      const res = await fetch(`${API}/${idFld.value}`, {
        method: 'PUT',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('Update failed');
    } else {
      const res = await fetch(API, {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('Create failed');
    }
    hideModal();
    fetchProducts(searchInput.value.trim());
  } catch (err) {
    alert('Save failed. See console.');
    console.error(err);
  }
});

// Edit/View/Delete handlers
window.onEdit = async (id) => {
  try {
    const res = await fetch(`${API}/${id}`);
    const p = await res.json();
    idFld.value = p._id;
    nameFld.value = p.name;
    descFld.value = p.description;
    priceFld.value = p.price;
    imageFld.value = p.image;
    categoryFld.value = p.category;
    showModal(true);
  } catch (err) { console.error(err); alert('Failed to fetch product'); }
};

window.onView = async (id) => {
  try {
    const res = await fetch(`${API}/${id}`);
    const p = await res.json();
    alert(`${p.name}\n\n$${p.price}\n\n${p.description || ''}`);
  } catch (err) { console.error(err); alert('Failed to fetch product'); }
};

window.onDelete = async (id) => {
  if (!confirm('Delete this product?')) return;
  try {
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    fetchProducts(searchInput.value.trim());
  } catch (err) { console.error(err); alert('Delete failed'); }
};

// UI wiring
newBtn.addEventListener('click', () => {
  productForm.reset();
  idFld.value = '';
  showModal(false);
});
cancelBtn.addEventListener('click', hideModal);
searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim();
  fetchProducts(q);
});

// Initial load
fetchProducts();
