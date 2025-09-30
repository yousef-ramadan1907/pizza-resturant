let bg_color = document.querySelector(".dark_mode");
let main = document.querySelector(".main");
let hov_botton = document.querySelectorAll("button");

const toggleIcon = () => {
  if (bg_color.classList.contains('fa-sun')) {
    bg_color.classList.replace('fa-sun', 'fa-moon');
    main.style.background = "rgba(155, 177, 167, 0.71)";
  } else {
    bg_color.classList.replace('fa-moon', 'fa-sun');
    main.style.background = "";
  }
};
bg_color.addEventListener("click", () => toggleIcon());

hov_botton.forEach(btn => {
  btn.addEventListener("click", () => {
    // شيل class active من كل الأزرار
    hov_botton.forEach(b => b.classList.remove("active"));


    // ضيف active للزرار اللي اتداس عليه
    btn.classList.add("active");
    hov_botton.forEach(b => b.classList.remove("bg-dark"));
  });
});