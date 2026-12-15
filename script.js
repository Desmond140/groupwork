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
