const library = document.querySelector(".sorai-library");
const filters = library.querySelector(".sorai-library-filters");
const grid = library.querySelector(".sorai-books-grid");
const status = library.querySelector(".sorai-library-status");
const normalize = (text) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const books = Array.from(grid.querySelectorAll(".sorai-book"), (card) => ({
  card,
  title: normalize(card.querySelector("h2").textContent),
  author: normalize(card.querySelector(":scope > p").textContent),
  language: card.dataset.language,
  categories: JSON.parse(card.dataset.categories),
}));

function updateBooks() {
  const query = normalize(filters.elements.query.value.trim());
  const language = filters.elements.language.value;
  const category = filters.elements.category.value;
  let count = 0;

  for (const book of books) {
    const matches = (book.title.includes(query) || book.author.includes(query))
      && (!language || book.language === language)
      && (!category || book.categories.includes(category));
    book.card.hidden = !matches;
    count += Number(matches);
  }

  grid.hidden = count === 0;
  status.textContent = count === 0 ? "No books match your filters." : "";
}

filters.addEventListener("input", updateBooks);
filters.addEventListener("submit", (event) => event.preventDefault());
updateBooks();
filters.hidden = false;
