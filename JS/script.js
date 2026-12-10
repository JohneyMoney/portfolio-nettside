function nathanielside(){
    console.log("Du blir tatt inn i Nathaniel sin side nå")
    console.log("Om du fortsatt ser dette er pcen eller nettet ditt veldig treigt")
}
function darkmode(){
    var element = document.body
    element.classList.toggle("dark-mode")
    localStorage.setItem("tema", element.classList.contains("dark-mode") ? "dark" : "light")
}
if (localStorage.getItem("tema") === "dark") {
    document.body.classList.add("dark-mode")
}

const button = document.getElementById("themeToggle");

// Apply saved theme on page load
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
}

button.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");

  // Save preference
  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});