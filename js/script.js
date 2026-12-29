let links = document.querySelectorAll("nav a");

for (let i = 0; i < links.length; i++) {
    links[i].addEventListener("click", function() {
        console.log("You clicked " + links[i].innerText);
    });
}

let boxes = document.querySelectorAll(".box");

for (let i = 0; i < boxes.length; i++) {
    boxes[i].addEventListener("click", function() {
        boxes[i].style.backgroundColor = "#d9f5d0";
    });

    boxes[i].addEventListener("dblclick", function() {
        boxes[i].style.backgroundColor = "#f1f5f1";
    });
}

let heading = document.querySelectorAll("h2");

for (let i = 0; i < heading.length; i++) {
    heading[i].addEventListener("click", function() {
        heading[i].style.color = "#83c978";
    });
}

let photo = document.querySelector("header img");

photo.addEventListener("mouseover", function() {
    photo.style.border = "5px solid #83c978";
});

photo.addEventListener("mouseout", function() {
    photo.style.border = "3px solid black";
});

let footer = document.querySelector("footer");

footer.addEventListener("click", function() {
    footer.innerText = "Thank you for visiting my portfolio!";
});
