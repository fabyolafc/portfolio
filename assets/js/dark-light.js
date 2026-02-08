const toggle = document.getElementById("theme-toggle");
const body = document.body;

// começa em dark
let isDark = true;

toggle.addEventListener("click", () => {
  isDark = !isDark;

  if (isDark) {
    body.classList.remove("light");
    toggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
  } else {
    body.classList.add("light");
    toggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
  }
});
