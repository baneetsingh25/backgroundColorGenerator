// //calling elements
let change = document.querySelector(".container");
let button = document.querySelector("button");

let colors={
  "colors": [
    "red",
    "blue",
    "green",
    "orange",
    "purple",
    "yellow",
    "pink",
    "turquoise",
    "lavender",
    "coral",
    "lime",
    "skyblue",
    "peachpuff",
    "indigo",
    "magenta",
    "teal",
    "maroon",
    "navy",
    "olive",
    "salmon",
    "slategray",
    "plum",
    "khaki",
    "chocolate",
    "crimson",
    "deeppink",
    "dodgerblue",
    "firebrick",
    "gold",
    "aquamarine",
    "steelblue",
    "tomato",
    "violet",
    "wheat",
    "darkorange",
    "mediumpurple",
    "seagreen",
    "orchid",
    "sienna",
    "springgreen",
    "tan",
    "thistle",
    "rosybrown",
    "sandybrown",
    "peru",
    "indianred",
    "mediumseagreen",
    "darksalmon",
    "lightcoral",
    "hotpink"
  ]
}


//generator
button.addEventListener("click",()=>{
    let index = Math.floor(Math.random()*50)+1;
    change.style.backgroundColor = colors["colors"][index];
})