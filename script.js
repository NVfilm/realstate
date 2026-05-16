window.addEventListener("load", () => {
setTimeout(() => {
document.getElementById("loader").style.display = "none";
}, 1500);
});

window.addEventListener("scroll", () => {

const scrollTop = document.documentElement.scrollTop;

const height =
document.documentElement.scrollHeight -
document.documentElement.clientHeight;

const scrolled = (scrollTop / height) * 100;

document.querySelector(".progress-bar").style.width =
scrolled + "%";
});

const cursor = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {
cursor.style.left = e.clientX + "px";
cursor.style.top = e.clientY + "px";
});

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

counter.innerText = "0";

const updateCounter = () => {

const target = +counter.getAttribute("data-target");

const c = +counter.innerText;

const increment = target / 200;

if(c < target){

counter.innerText = `${Math.ceil(c + increment)}`;

setTimeout(updateCounter, 10);

}else{
counter.innerText = target;
}

};

updateCounter();

});

const form = document.getElementById("whatsappForm");

if(form){

form.addEventListener("submit", function(e){

e.preventDefault();

const name =
document.getElementById("name").value;

const phone =
document.getElementById("phone").value;

const email =
document.getElementById("email").value;

const property =
document.getElementById("property").value;

const budget =
document.getElementById("budget").value;

const message =
document.getElementById("message").value;

const whatsappMessage =
`Luxury Consultation Request:%0A%0A
Name: ${name}%0A
Phone: ${phone}%0A
Email: ${email}%0A
Property Interest: ${property}%0A
Budget: ${budget}%0A
Message: ${message}`;

window.open(
`https://wa.me/918796493504?text=${whatsappMessage}`,
"_blank"
);

});

}