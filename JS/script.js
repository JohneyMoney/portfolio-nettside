function nathanielside(){
    console.log("Du blir tatt inn i Nathaniel sin side nå")
    console.log("Om du fortsatt ser dette er pcen eller nettet ditt veldig treigt")
}
if (localStorage.getItem("tema") === "dark") {
    document.body.classList.add("dark-mode")
}
function darkmode(){
    var element = document.body
    element.classList.toggle("dark-mode")
    localStorage.setItem("tema", element.classList.contains("dark-mode") ? "dark" : "light")
}