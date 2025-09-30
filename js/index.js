let bg_color= document.querySelector(".dark_mode");
let main = document.querySelector(".main");
let pizzaPage= document.querySelector(".pizza");
let drinksPage= document.querySelector(".drinks");
let SweetPage= document.querySelector(".sweet");

const toggleIcon = () => {
  if (bg_color.classList.contains('fa-sun')) {
    bg_color.classList.replace('fa-sun', 'fa-moon');
    main.style.background="rgba(155, 177, 167, 0.71)";
  } else {
    bg_color.classList.replace('fa-moon', 'fa-sun');
    main.style.background="";
  }
};

  bg_color.addEventListener("click", () => toggleIcon());
const goToPagePizza = () => {
  window.location.href = "menu.html"; 
};
  pizzaPage.addEventListener("click", () => goToPagePizza());
  const goToPageDrinks = () => {
  window.location.href = "drinks.html"; 
};
  drinksPage.addEventListener("click", () => goToPageDrinks());
  const goToPageSweet = () => {
  window.location.href = "sweet.html"; 
};
  SweetPage.addEventListener("click", () => goToPageSweet());
