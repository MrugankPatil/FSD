const API = '/api/users';
const usersGrid = document.getElementById('usersGrid');
const searchInput = document.getElementById('searchInput');
const newUserBtn = document.getElementById('newUserBtn');
const modal = document.getElementById('modal');
const userForm = document.getElementById('userForm');
const modalTitle = document.getElementById('modalTitle');
const cancelBtn = document.getElementById('cancelBtn');

// Form fields
const userIdFld = document.getElementById('userId');
const nameFld = document.getElementById('name');
const emailFld = document.getElementById('email');
const passwordFld = document.getElementById('password');
const bioFld = document.getElementById('bio');
const contactFld = document.getElementById('contact');

let allUsers = [];

// Helper functions
function showModal(edit = false) {
  modalTitle.textContent = edit ? 'Edit User' : 'Add User';
  modal.classList.remove('hidden');
}

function hideModal() {
  modal.classList.add('hidden');
  userForm.reset();
  userIdFld.value = '';
}

// Render users
function renderUsers(users) {
  usersGrid.innerHTML = users
    .map(
      (u) => `
    <div class="card">
      <h3>${u.name}</h3>
      <p><strong>Email:</strong> ${u.email}</p>
      <p><strong>Bio:</strong> ${u.bio || '—'}</p>
      <p><strong>Contact:</strong> ${u.contact || '—'}</p>
      <div class="actions">
        <button class="edit" onclick="editUser('${u._id}')">Edit</button>
        <button class="delete" onclick="deleteUser('${u._id}')">Delete</button>
      </div>
    </div>`
    )
    .join('');
}

// Fetch all users
async function fetchUsers(q = '') {
  try {
    const res = await fetch(API);
    allUsers = await res.json();
    const filtered = q
      ? allUsers.filter(
          (u) =>
            u.name.toLowerCase().includes(q.toLowerCase()) ||
            u.email.toLowerCase().includes(q.toLowerCase())
        )
      : allUsers;
    renderUsers(filtered);
  } catch (err) {
    console.error('Error fetching users:', err);
  }
}

// Add or Update user
userForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const user = {
    name: nameFld.value,
    email: emailFld.value,
    password: passwordFld.value,
    bio: bioFld.value,
    contact: contactFld.value,
  };

  try {
    if (userIdFld.value) {
      // Update
      const res = await fetch(`${API}/${userIdFld.value}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user),
      });
      if (!res.ok) throw new Error('Update failed');
    } else {
      // Create
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user),
      });
      if (!res.ok) throw new Error('Create failed');
    }
    hideModal();
    fetchUsers();
  } catch (err) {
    console.error('Error saving user:', err);
    alert('Failed to save user.');
  }
});

// Edit user
window.editUser = async (id) => {
  try {
    const res = await fetch(`${API}/${id}`);
    const u = await res.json();
    userIdFld.value = u._id;
    nameFld.value = u.name;
    emailFld.value = u.email;
    passwordFld.value = ''; // Password not fetched
    bioFld.value = u.bio;
    contactFld.value = u.contact;
    showModal(true);
  } catch (err) {
    console.error('Error editing user:', err);
  }
};

// Delete user
window.deleteUser = async (id) => {
  if (!confirm('Delete this user?')) return;
  try {
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    fetchUsers();
  } catch (err) {
    console.error('Error deleting user:', err);
  }
};

// Events
newUserBtn.addEventListener('click', () => showModal(false));
cancelBtn.addEventListener('click', hideModal);
searchInput.addEventListener('input', (e) => fetchUsers(e.target.value));

// Initial load
fetchUsers();
