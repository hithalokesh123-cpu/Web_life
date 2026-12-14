
let input = document.getElementById("userInput");
let output = document.getElementById("output");

let apply = document.getElementById("applyBtn");
let red = document.getElementById("redBtn");
let green = document.getElementById("greenBtn");
let bold = document.getElementById("boldBtn");
let size = document.getElementById("sizeBtn");
let clear = document.getElementById("clearBtn");

// Apply Text
apply.addEventListener("click", function() {
    output.innerText = input.value;
});

// Change text to Red
red.addEventListener("click", function() {
    output.style.color = "red";
});

// Change text to Green
green.addEventListener("click", function() {
    output.style.color = "green";
});

// Make text Bold
bold.addEventListener("click", function() {
    output.style.fontWeight = "bold";
});

// Increase Font Size
size.addEventListener("click", function() {
    output.style.fontSize = "30px";
});

// Clear Text
clear.addEventListener("click", function() {
    output.innerText = "";
    input.value = "";
});
