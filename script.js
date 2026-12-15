const movies = [
  { title: "Nairobi Half Life", genre: "Drama", year: 2012, rating: 4.5, watched: true },
  { title: "Inception", genre: "Sci-Fi", year: 2010, rating: 4.8, watched: false },
  { title: "The Lion King", genre: "Animation", year: 1994, rating: 4.7, watched: true },
  { title: "Black Panther", genre: "Action", year: 2018, rating: 4.3, watched: false },
  { title: "Supa Modo", genre: "Drama", year: 2018, rating: 4.4, watched: false },
];

// Which tab we are on: "to-watch" or "watched"
let currentTab = "to-watch";

// Grab the things we need from the page
const tabs = document.querySelectorAll(".tab");
const form = document.getElementById("add-form");
const message = document.getElementById("form-message");

// The HTML has no list, so we make one and put it under the tabs
const list = document.createElement("ul");
list.id = "movie-list";
document.querySelector(".navigation-tabs").after(list);


// Show the movies for the current tab
function showMovies() {
  list.innerHTML = "";

  // Highlight the active tab
  tabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.tab === currentTab);
  });

  movies.forEach((movie) => {
    // Skip movies that belong to the other tab
    if (movie.watched !== (currentTab === "watched")) return;
const item = document.createElement("li");
item.classList.add("movie");

const title = document.createElement("h3");
title.textContent = movie.title;

const details = document.createElement("p");
details.textContent = movie.genre + " | " + movie.year;
if (movie.rating) {
  details.textContent += " | Rating: " + movie.rating;
}

const button = document.createElement("button");
button.type = "button";
button.classList.add("btn", "btn-primary");
button.textContent = movie.watched ? "Move back to watch list" : "Mark as watched";
button.addEventListener("click", () => {
  movie.watched = !movie.watched;
  showMovies();
});

item.append(title, details, button);
list.append(item);

  });

  // Nothing to show?
  if (list.children.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "No movies here yet.";
    list.append(empty);
  }
}

// Nothing to show?
  if (list.children.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "No movies here yet.";
    list.append(empty);
  }
}

// Switch tabs
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    currentTab = tab.dataset.tab;
    showMovies();
  });
});

// Add a new movie
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = document.getElementById("title").value.trim();
  const genre = document.getElementById("genre").value;
  const year = Number(document.getElementById("year").value);
  const ratingText = document.getElementById("rating").value;

  // Title, genre and year are required
  if (title === "" || genre === "" || !year) {
    message.style.color = "red";
    message.textContent = "Please fill in all required fields.";
    return;
  }

   // Rating 1 to 5
  const rating = Number(ratingText);
  if (ratingText !== "" && (rating < 1 || rating > 5)) {
    message.style.color = "red";
    message.textContent = "Rating must be between 1 and 5.";
    return;
  }

  movies.push({ title, genre, year, rating, watched: false });

  form.reset();
  message.style.color = "green";
  message.textContent = title + " was added to your watchlist.";

  currentTab = "to-watch";
  showMovies();
});

// Start with an empty message and draw the list
message.textContent = "";
showMovies();