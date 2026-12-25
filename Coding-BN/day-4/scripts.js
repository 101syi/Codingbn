const skills = ["HTML", "CSS", "JavaScript"];

console.log(skills[0]); // HTML
console.log(skills[2]); // JavaScript
console.log(skills.length); // 3
console.log(skills[3]); // undefined


skills.push("JavaScript");
console.log(skills.length); // 3

const removed = skills.pop(); //last in, first out
console.log(removed); // JavaScript
console.log(skills); // ["HTML", "CSS"]

const project = {
title: "Portfolio",
category: "web",
featured: true
};

console.log(project.title); // Portfolio
project.featured = false;
console.log(project.featured); // false

const projects = [
    { title: "Portfolio", category: "web" },
    { title: "Recipe page", category: "web" },
    { title: "Logo concept", category: "design" }
];

console.log(projects[0].title); // Portfolio
console.log(projects[0]);
console.log(projects.length); // 3

// Reuse the projects array.
for (const project of projects) {
console.log(project.title);
}

player = [
    {name: "Jane", game:"Valorant"},
    {name: "Alice", game:"Minecraft"},
    {name: "Minny", game:"Roblox"},
]

player.push({name:"Ben", game:"LoL"});
player.push({name:"Mike", game:"Backroom"});
console.log(player);
player.pop();
console.log(player);
console.log(player[3]);
console.log(player[3].name);

//map similar to using function
const titles = projects.map((project) => {
return project.title;
});
console.log(titles);

const webProjects = projects.filter((project) => {
return project.category === "web";
});

console.log(webProjects.length); // 2
console.log(webProjects);
console.log(projects.length); // 3

const greeting = document.querySelector("#greeting");
console.log(greeting);
greeting.textContent = "Welcome to my portfolio";

const name = "Alya";
greeting.textContent = `Hello from ${name}!`;

greeting.classList.add("highlight");
greeting.classList.remove("highlight");
greeting.classList.toggle("highlight");

const hello = document.querySelector("#hello");

hello.addEventListener("click", () => {
greeting.textContent = "Thanks for visiting!";
});

const visitor = document.querySelector("#visitor");
visitor.addEventListener("input", () => {
greeting.textContent = `Hello, ${visitor.value}!`;
});

const list = document.querySelector("#project-list");
const card = document.createElement("article");
card.classList.add("project");
card.textContent = "My Portfolio";
list.append(card);

function renderProjects(items) {
    list.replaceChildren();
    for (const project of items) {
        const card = document.createElement("article");
        card.classList.add("project");
        card.textContent = project.title;
        list.append(card);
    }
}

renderProjects(projects);

//CRUD = CREATE, READ, UPDATE, DELETE

const form = document.querySelector("#contact-form");
const feedback = document.querySelector("#feedback");
const feedbackCount = document.querySelector("#feedback-count");
const emailInput = document.querySelector("#email");
const subjectInput = document.querySelector("#subject");
const messageInput = document.querySelector("#message");

form.addEventListener("submit", function (event){
    event.preventDefault();
    feedback.textContent = "Form submitted!";
    const email = emailInput.value;
    const subject = subjectInput.value.trim(); 
    const message = messageInput.value.trim(); //remove white space & new line
    const feedbackCount = message.length;
    console.log(`${message} counter: ${feedbackCount}`);

    if (subject.length < 10) {
        feedback.textContent = "Use at least 10 characters for SUBJECT.";
        messageInput.focus(); //auto cursor to message for editing
        return;
    }

    if (message.length < 10) {
        feedback.textContent = "Use at least 10 characters for MESSAGE.";
        return;
    }else{
        feedback.textContent = "Preview ready. Nothing was sent.";
        feedback.textContent = `Message Length: ${feedbackCount}
                                Form Submitted! 
                                Hello Brunei 
                                Preview for ${email}:
                                ${message}`;
    }

});


localStorage.setItem("portfolio-theme", "dark");
const savedTheme = localStorage.getItem("portfolio-theme");
localStorage.removeItem("portfolio-theme");

const themeButton = document.querySelector(".theme");
themeButton.addEventListener("click", function() {
    const isDark = document.body.classList.toggle("dark");
    localStorage.setItem(
        "portfolio-theme",
        isDark ? "dark" : "light"
    );   
});

const savedTheme_ = localStorage.getItem("portfolio-theme");
if (savedTheme_ === "dark") {
    document.body.classList.add("dark");
}



localStorage.setItem("portfolio-size", "textSize");
const savedSize = localStorage.getItem("portfolio-size");
localStorage.removeItem("portfolio-size");

const sizeButton = document.querySelector(".textSize");
sizeButton.addEventListener("click", function() {
    const isSize = document.body.classList.toggle("textSize");

    localStorage.setItem(
        "portfolio-size",
        isSize ? "textSize" : "normal"
    );
});

const savedSize_ = localStorage.getItem("portfolio-size");
if (savedSize_ === "textSize") {
    document.body.classList.add("textSize");
}

//async function use whe calling dataset to load, use await to ensure data load then proceed next step
const btnPick = document.querySelector(".btn-pick");
const heroName = document.querySelector("#hero-name");

btnPick.disabled = false;
btnPick.textContent = "Pick a Hero";

async function loadHeroes() {
    btnPick.disabled = true;
    btnPick.textContent = "Loading...";

    try {
        const response = await fetch("https://api.deadlock-api.com/v1/assets/heroes");
        if (!response.ok) throw new Error("Request failed");
        const heroes = await response.json();
    
        const number = Math.floor(Math.random() * heroes.length);
        console.log(heroes[number].description?.role || "Unknown");

        heroName.innerHTML = `Name: ${heroes[number].name}
                            Role: ${heroes[number].description.role}
                            <img src=${heroes[number].images.icon_hero_card_webp} alt=${heroes[number].name}>`;   
    } catch (error) {
        heroName.textContent = "Could not load heroes. Try again.";
    } finally {
        btnPick.disabled = false;
        btnPick.textContent = "Pick a Hero";
    }      
}

if (btnPick) {
    btnPick.addEventListener("click", loadHeroes); 
}



