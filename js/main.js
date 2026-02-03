var bar=document.querySelectorAll(".sc")
var navbar=document.getElementsByTagName("nav")[0]
window.addEventListener("scroll", function () {
  if (window.scrollY > 0) {
    for (var i = 0; i < bar.length; i++) {
      bar[i].classList.remove("text-white");
      bar[i].classList.add("text-secondary");
    }
      navbar.classList.add("bg-secondary-subtle")

  
  } else {
    for (var i = 0; i < bar.length; i++) {
      bar[i].classList.remove("text-secondary");
      bar[i].classList.add("text-white");
    }
    navbar.classList.remove("bg-secondary-subtle")
  }
});