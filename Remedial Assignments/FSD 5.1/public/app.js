const API_BASE = '/api/posts';
const form = document.getElementById('postForm');
const postIdField = document.getElementById('postId');
const titleField = document.getElementById('title');
const authorField = document.getElementById('author');
const contentField = document.getElementById('content');
const postsContainer = document.getElementById('postsContainer');
const resetBtn = document.getElementById('resetBtn');

async function fetchPosts() {
  const res = await fetch(API_BASE);
  const posts = await res.json();
  renderPosts(posts);
}

function renderPosts(posts) {
  if (!posts.length) {
    postsContainer.innerHTML = '<p>No posts yet.</p>';
    return;
  }
  postsContainer.innerHTML = posts
    .map(
      (p) => `
    <div class="post-card" data-id="${p._id}">
      <div style="flex:1">
        <h3>${p.title}</h3>
        <div class="post-meta">By ${p.author || 'Anonymous'} • ${new Date(p.createdAt).toLocaleString()}</div>
        <p>${p.content.substring(0, 250)}${p.content.length > 250 ? '...' : ''}</p>
      </div>
      <div class="post-actions">
        <button onclick="editPost('${p._id}')">Edit</button>
        <button onclick="viewPost('${p._id}')">View</button>
        <button onclick="deletePost('${p._id}')">Delete</button>
      </div>
    </div>`
    )
    .join('');
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = postIdField.value;
  const payload = {
    title: titleField.value.trim(),
    author: authorField.value.trim(),
    content: contentField.value.trim(),
  };

  const method = id ? 'PUT' : 'POST';
  const url = id ? `${API_BASE}/${id}` : API_BASE;

  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (res.ok) {
    resetForm();
    fetchPosts();
    alert(id ? 'Post updated!' : 'Post created!');
  } else {
    alert('Error saving post');
  }
});

async function editPost(id) {
  const res = await fetch(`${API_BASE}/${id}`);
  const post = await res.json();
  postIdField.value = post._id;
  titleField.value = post.title;
  authorField.value = post.author || '';
  contentField.value = post.content;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function viewPost(id) {
  const res = await fetch(`${API_BASE}/${id}`);
  const post = await res.json();
  alert(`Title: ${post.title}\nAuthor: ${post.author}\n\n${post.content}`);
}

async function deletePost(id) {
  if (!confirm('Delete this post?')) return;
  await fetch(`${API_BASE}/${id}`, { method: 'DELETE' });
  fetchPosts();
}

function resetForm() {
  postIdField.value = '';
  titleField.value = '';
  authorField.value = '';
  contentField.value = '';
}

resetBtn.addEventListener('click', resetForm);
fetchPosts();
