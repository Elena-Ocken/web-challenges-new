console.clear();

function handleLikeButtonClick(event) {
  const buttonElement = event.target;
  buttonElement.classList.toggle("post__button--liked");
}

const likeButton = document.querySelector('[data-js="like-button"]');
likeButton.addEventListener("click", handleLikeButtonClick);

const likeButton2 = document.querySelector('[data-js="like-button"]');
likeButton2.addEventListener("click", handleLikeButtonClick);
// Exercise:
// Use document.createElement() and append another social media post to the body.
const article = document.createElement("article");
document.body.append(article);
article.classList.add("post");
const p = document.createElement("p");
article.append(p);
p.classList.add("post__content");
p.textContent = "I love Cats 😻";
const footer = document.createElement("footer");
article.append(footer);
footer.classList.add("post__footer");
const span = document.createElement("span");
footer.append(span);
span.classList.add("post__username");
span.textContent = "@Neko";
const button = document.createElement("button");
footer.append(button);
button.textContent = "♥ Like";
button.classList.add("post__button");

button.addEventListener("click", handleLikeButtonClick);
