const words = [
"Full Stack Java Developer",
"Java Programmer",
"Frontend Developer"
];

let i = 0;
let j = 0;
let deleting = false;

const typing = document.getElementById("typing");

function type(){

let current = words[i];

if(!deleting){

typing.textContent = current.substring(0,j++);

if(j>current.length){

deleting=true;

setTimeout(type,1500);

return;

}

}else{

typing.textContent=current.substring(0,j--);

if(j==0){

deleting=false;

i=(i+1)%words.length;

}

}

setTimeout(type,deleting?60:120);

}

type();

window.addEventListener("load",()=>{

setTimeout(()=>{

document.getElementById("loader").style.opacity="0";

setTimeout(()=>{

document.getElementById("loader").style.display="none";

},800);

},1500);

});

tsParticles.load("particles-js",{

background:{
color:"#0f172a"
},

fpsLimit:60,

particles:{

number:{
value:70
},

color:{
value:"#8b5cf6"
},

links:{
enable:true,
distance:150,
color:"#8b5cf6",
opacity:.4
},

move:{
enable:true,
speed:2
},

size:{
value:3
},

opacity:{
value:.5
}

}

});
const glow=document.createElement("div");

glow.className="cursor-glow";

document.body.appendChild(glow);

document.addEventListener("mousemove",(e)=>{

glow.style.left=e.clientX+"px";

glow.style.top=e.clientY+"px";

});

// ==========================
// Counter Animation
// ==========================

const counters = document.querySelectorAll(".stat-card h3");

const speed = 80;

const counterObserver = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const counter = entry.target;

const target = counter.innerText.replace("+","").replace("%","");

let count = 0;

const update = ()=>{

if(count < target){

count++;

counter.innerText = counter.innerText.includes("%")
? count+"%"
: counter.innerText.includes("+")
? count+"+"
: count;

setTimeout(update,speed);

}else{

counter.innerText = entry.target.dataset.original || entry.target.innerText;

}

}

counter.dataset.original = counter.innerText;

update();

counterObserver.unobserve(counter);

}

});

});

counters.forEach(counter=>counterObserver.observe(counter));
//==========================
// Skills Animation
//==========================

const progressBars = document.querySelectorAll(".progress-bar");

const skillsObserver = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.width=entry.target.classList.contains("html")?"95%":
entry.target.classList.contains("css")?"90%":
entry.target.classList.contains("js")?"85%":
entry.target.classList.contains("java")?"95%":
entry.target.classList.contains("advjava")?"90%":
entry.target.classList.contains("spring")?"90%":
"85%";

}

});

});

progressBars.forEach(bar=>{

bar.style.width="0";

skillsObserver.observe(bar);

});

// ==========================
// Project Animation
// ==========================

const projectCards=document.querySelectorAll(".project-card");

const projectObserver=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0px)";

}

});

});

projectCards.forEach(card=>{

card.style.opacity="0";

card.style.transform="translateY(80px)";

card.style.transition="1s";

projectObserver.observe(card);

});

//============================
// Timeline Animation
//============================

const timelineItems=document.querySelectorAll(".timeline-item");

const timelineObserver=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateX(0px)";

}

});

});

timelineItems.forEach(item=>{

item.style.opacity="0";

item.style.transform="translateX(-100px)";

item.style.transition="1s";

timelineObserver.observe(item);

});

//==========================
// Contact Animation
//==========================

const contactCards=document.querySelectorAll(".contact-card");

const contactObserver=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0px)";

}

});

});

contactCards.forEach(card=>{

card.style.opacity="0";

card.style.transform="translateY(60px)";

card.style.transition="1s";

contactObserver.observe(card);

});

//==========================
// EmailJS Contact Form
//==========================

// Replace with your own values
const PUBLIC_KEY = "A5siJLfu0QZxe9Gkf";
const SERVICE_ID = "service_xlrj60k";
const TEMPLATE_ID = "template_65srgor";

emailjs.init({
    publicKey: PUBLIC_KEY
});

const form = document.getElementById("contact-form");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const params = {

        from_name: document.getElementById("name").value,

        from_email: document.getElementById("email").value,

        subject: document.getElementById("subject").value,

        message: document.getElementById("message").value

    };

    emailjs.send(SERVICE_ID, TEMPLATE_ID, params)

        .then(() => {

            alert("Message sent successfully!");

            form.reset();

        })

        .catch((error) => {

            console.error(error);

            alert("Failed to send message.");

        });

});

const scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){
        scrollBtn.style.display="block";
    }else{
        scrollBtn.style.display="none";
    }

});

scrollBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href")).scrollIntoView({

behavior:"smooth"

});

});

});

const hidden=document.querySelectorAll("section");

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

hidden.forEach(section=>{

section.classList.add("hidden");

observer.observe(section);

});

window.addEventListener("load",()=>{

document.getElementById("loader").style.display="none";

});