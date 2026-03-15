let form =document.querySelector("form")
let inputs = document.querySelectorAll("input")
let main= document.querySelector("#main")
let nm = document.querySelector("#name")
let email = document.querySelector("#email")


form.addEventListener("submit",function(e){
    e.preventDefault();
    let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(nm.value.length < 3) {
     document.querySelector("#hiden").style.display = "initial";  
   
    } else if(!pattern.test(email)) {
        alert("Enter a valid email");
        return
    }

let card = document.createElement("div");
card.classList.add("card");

let profile = document.createElement("div");
profile.classList.add("profile");

let image = document.createElement("img");
image.setAttribute("src",inputs[3].value);


let h3 = document.createElement("h3");
h3.textContent=inputs[0].value
let h5 = document.createElement("h5");
h5.textContent=inputs[1].value
let p = document.createElement("p");
p.textContent=inputs[2].value

profile.appendChild(image);
profile.appendChild(h3);
profile.appendChild(h5);
profile.appendChild(p);

card.appendChild(profile);


document.querySelector(".card-container").appendChild(card);
form.reset();
})