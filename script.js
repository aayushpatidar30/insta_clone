const API = "http://localhost:5000/api";

function login() {
  fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: email.value, password: password.value })
  })
  .then(res => res.json())
  .then(data => {
    localStorage.setItem("token", data.token);
    location.href = "feed.html";
  });
}

function signup() {
  fetch(`${API}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: sname.value,
      email: semail.value,
      password: spassword.value
    })
  }).then(() => alert("Signup successful"));
}

function loadFeed() {
  fetch(`${API}/posts/feed`, {
    headers: { Authorization: localStorage.getItem("token") }
  })
  .then(res => res.json())
  .then(posts => {
    feed.innerHTML = posts.map(p => `
      <div class="card">
        <b>${p.user.username}</b>
        <img src="${p.imageUrl}">
        <p>${p.caption}</p>
        <button onclick="likePost('${p._id}')">❤️ ${p.likes.length}</button>
      </div>
    `).join("");
  });
}

function likePost(id) {
  fetch(`${API}/posts/${id}/like`, {
    method: "POST",
    headers: { Authorization: localStorage.getItem("token") }
  }).then(loadFeed);
}

function createPost() {
  fetch(`${API}/posts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: localStorage.getItem("token")
    },
    body: JSON.stringify({ imageUrl: imageUrl.value, caption: caption.value })
  }).then(() => alert("Post Created"));
}
