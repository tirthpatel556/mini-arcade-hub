console.log("Arcade initialized");
const games = [
  {
    id: 1,
    name: "snake",
    category: "arcade",
    description: "Classic arcade",
    image: "",
    url: "#",
  },
  {
    id: 2,
    name: "tic-tac-toe",
    category: "strategy",
    description: "Strategy",
    image: "",
    url: "/games/tic-tac-toe/",
  },
  {
    id: 3,
    name: "Memory",
    category: "puzzle",
    description: "Brain challenge",
    image: "",
    url: "/games/memory",
  },
];

const gamesGrid = document.getElementById("games-grid");

games.forEach((game) => {
  const {name, category, description, url} = game
  gamesGrid.innerHTML += `<article class="game-card">
                    <span class="game-category"> ${category}</span>
                    <h3 class="game-name"> ${name}</h3>
                    <p class="game-description">${description}</p>
                    <a href="${url}" class="game-button">Play Game</a>
                    </article>`;
});

const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");

navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    navToggle.textContent = isOpen ? "✕" : "☰";
    navToggle.setAttribute("aria-expanded", isOpen);
});

navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        navToggle.textContent = "☰";
        navToggle.setAttribute("aria-expanded", "false");
    });
});
