const postTitle = document.getElementById('postTitle');
const postContent = document.getElementById('postContent');
const addPostBtn = document.getElementById('addPostBtn');
const postsContainer = document.getElementById('postsContainer');

// Load posts from localStorage
let posts = JSON.parse(localStorage.getItem('devPosts')) || [];

function renderPosts() {
  postsContainer.innerHTML = '';
  posts.reverse().forEach((post, index) => {
    const postDiv = document.createElement('div');
    postDiv.className = 'post';
    postDiv.innerHTML = `
      <h3>${post.title}</h3>
      <p>${post.content}</p>
      <small>Posted on ${new Date(post.date).toLocaleString()}</small>
    `;
    postsContainer.appendChild(postDiv);
  });
}

addPostBtn.addEventListener('click', () => {
  if (postTitle.value.trim() && postContent.value.trim()) {
    const newPost = {
      title: postTitle.value,
      content: postContent.value,
      date: new Date()
    };
    posts.push(newPost);
    localStorage.setItem('devPosts', JSON.stringify(posts));
    postTitle.value = '';
    postContent.value = '';
    renderPosts();
  } else {
    alert('Please enter a title and content!');
  }
});

// Initial render
renderPosts();
