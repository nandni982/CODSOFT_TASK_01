/* ==========================
MOBILE MENU
========================== */

const menuBtn=document.getElementById("menu-btn");

const navbar=document.getElementById("navbar");

menuBtn.addEventListener("click",()=>{

navbar.classList.toggle("show");

});


/* ===================================
      COUNTER ANIMATION
=================================== */

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const target = +counter.dataset.target;

    let count = 0;

    const increment = target / 100;

    const updateCounter = () => {

        count += increment;

        if (count < target) {

            counter.innerText = Math.ceil(count);

            requestAnimationFrame(updateCounter);

        } else {

            counter.innerText = target + "+";

        }

    };

    updateCounter();

});


/*===========================

THEME SWITCHER

============================*/

const themeBtn=document.getElementById("themeBtn");

const body=document.body;

const currentTheme=localStorage.getItem("theme");

if(currentTheme==="light"){

body.classList.add("light-theme");

themeBtn.innerHTML="☀";

}

themeBtn.addEventListener("click",()=>{

body.classList.toggle("light-theme");

if(body.classList.contains("light-theme")){

themeBtn.innerHTML="☀";

localStorage.setItem("theme","light");

}

else{

themeBtn.innerHTML="🌙";

localStorage.setItem("theme","dark");

}

});


/* =========================
   TYPING ANIMATION
========================= */

const typingElement = document.getElementById("typing");

const roles = [
    "Full Stack Developer",
    "MERN Stack Developer",
    "Problem Solver",
    "Tech Enthusiast",
    "Open Source Learner"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (!isDeleting) {

        typingElement.textContent =
            currentRole.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentRole.length) {

            isDeleting = true;

            setTimeout(typeEffect, 1500);

            return;

        }

    } else {

        typingElement.textContent =
            currentRole.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            isDeleting = false;

            roleIndex = (roleIndex + 1) % roles.length;

        }

    }

    setTimeout(typeEffect, isDeleting ? 60 : 100);

}

typeEffect();


/* =========================
   SCROLL REVEAL
========================= */

const reveals =
document.querySelectorAll(".reveal");

const observer =
new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("active");

}

});

},{

threshold:0.2

});

reveals.forEach(section=>{

observer.observe(section);

});


const form =
document.getElementById("contactForm");

form.addEventListener("submit", async function(e){

e.preventDefault();

const name=
document.getElementById("name").value.trim();

const email=
document.getElementById("email").value.trim();

const subject=
document.getElementById("subject").value.trim();

const message=
document.getElementById("message").value.trim();

if(

name==="" || email==="" || subject==="" || message===""

){

alert("Please fill all fields.");

return;

}

const submitBtn = form.querySelector("button");
const originalText = submitBtn.textContent;
submitBtn.textContent = "Sending...";
submitBtn.disabled = true;

try{

    const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { "Accept": "application/json" }
    });

    if(response.ok){
        alert("Message Sent Successfully!");
        form.reset();
    } else {
        alert("Something went wrong. Please try again or email me directly.");
    }

} catch(error){

    alert("Something went wrong. Please check your internet connection.");
    console.error(error);

} finally {

    submitBtn.textContent = originalText;
    submitBtn.disabled = false;

}

});

/*=============================

PRELOADER

==============================*/

window.addEventListener("load",()=>{

const loader=

document.getElementById("preloader");

loader.style.opacity="0";

loader.style.visibility="hidden";

});




window.addEventListener("scroll",()=>{

const scroll=

document.documentElement.scrollTop;

const height=

document.documentElement.scrollHeight-

document.documentElement.clientHeight;

const progress=

(scroll/height)*100;

document.getElementById(

"progress-bar"

).style.width=

progress+"%";

});


/*============================

GITHUB API

=============================*/

const githubContainer =
document.getElementById("githubRepos");

// ⚠️ IMPORTANT: Replace "YOUR_GITHUB_USERNAME" below with your real GitHub username
const GITHUB_USERNAME = "nandni982";

function showGithubSkeleton(){

let skeletons = "";

for(let i=0; i<3; i++){

skeletons += `
<div class="repo-card skeleton">
    <div class="skeleton-line skeleton-title"></div>
    <div class="skeleton-line"></div>
    <div class="skeleton-line short"></div>
</div>
`;

}

githubContainer.innerHTML = skeletons;

}

function timeAgo(dateString){

const date = new Date(dateString);
const seconds = Math.floor((new Date() - date) / 1000);

const intervals = {
    year: 31536000,
    month: 2592000,
    day: 86400
};

for(const [unit, secondsInUnit] of Object.entries(intervals)){
    const count = Math.floor(seconds / secondsInUnit);
    if(count >= 1){
        return `${count} ${unit}${count > 1 ? "s" : ""} ago`;
    }
}

return "today";

}

async function loadRepositories(){

showGithubSkeleton();

try{

if(GITHUB_USERNAME === "nandni982"){
    throw new Error("GitHub username not set");
}

const response =
await fetch(
`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=12`
);

if(!response.ok){
    throw new Error("GitHub API error");
}

const allRepos = await response.json();

// Skip forked repos, show only original work, top 6 most recently updated
const repos = allRepos
    .filter(repo => !repo.fork)
    .slice(0, 6);

if(repos.length === 0){
    githubContainer.innerHTML =
    `<p class="github-empty">No public repositories found yet.</p>`;
    return;
}

githubContainer.innerHTML="";

repos.forEach(repo=>{

githubContainer.innerHTML += `

<div class="repo-card">

<h3>${repo.name}</h3>

<p>

${repo.description || "No description available."}

</p>

<div class="repo-meta">

${repo.language ? `<span class="repo-lang"><span class="lang-dot"></span>${repo.language}</span>` : ""}

<span class="repo-updated">Updated ${timeAgo(repo.updated_at)}</span>

</div>

<div class="repo-footer">

<span>⭐ ${repo.stargazers_count}</span>

<a href="${repo.html_url}"
target="_blank" rel="noopener">

View <i class="fa-brands fa-github"></i>

</a>

</div>

</div>

`;

});

}

catch(error){

githubContainer.innerHTML=

`<div class="github-fallback">
    <p>Couldn't load repositories right now.</p>
    <p class="github-fallback-sub">Make sure <code>GITHUB_USERNAME</code> in script.js is set to a real GitHub username.</p>
</div>`;

console.error(error);

}

}

loadRepositories();