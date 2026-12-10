let c = 0;
let ci = 0;
let cd = 0;

function inc() {
    c = (c >= 25) ? 0 : c + 1; 
    ci = (ci >= 25) ? 0 : ci + 1; 
    update();
}

function update() {
    document.getElementById("teller").textContent = c;
    document.getElementById("incCount").textContent = ci;
}