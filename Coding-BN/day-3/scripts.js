console.log("Hello World")
console.log(2 + 3)
console.log("2+3")

const name = "Alya";
let projectCount = 2;
let counter = 150*10;

projectCount = 3;

console.log(name);
console.log(projectCount);
console.log(counter);

const available = true;
let bio;
const selectedProject = null;
console.log(typeof name); // string
console.log(typeof projectCount); // number
console.log(typeof available); // boolean

let completed = 3;
const total = 5;

const progress = (completed / total) * 100;
console.log(progress); // 60
console.log(7 % 2); // 1

completed += 1;
console.log(completed); // 4

console.log(2 + 3); // 5
console.log("2" + "3"); // "23"
console.log(Number("2") + 3); // 5
console.log(String(2)+"45");
console.log(Number("hello")); // NaN

const intro = `Hi, I am ${name}.`;
const summary = `I have ${projectCount} projects.`; //backtick can do new lien according to text in script
const summary_1 = "I have ${projectCount} projects."; //double quote cannot include var retrieving
const text_1 = `helllo
my
name 
is`;

console.log(intro);
console.log(summary);
console.log(summary_1);
console.log(text_1);


const visitor_name = prompt("what is your name?");

document.getElementById("greeting").textContent = `Hello ${visitor_name}!`;
// document.getElementById("#greeting").textContent = `Hello ${visitor_name}!`;
// document.querySelector("#greeting").textContent = `Hello ${visitor_name}!`;
// document.querySelector(".greeting").textContent = `Hello ${visitor_name}!`;

const hasProjects = true;
const available_ = false;

console.log(hasProjects && available_); // false
console.log(hasProjects || available_); // true
console.log(!available);

if(hasProjects && available_){
    console.log("lots of project and not available");
}
if(hasProjects && !available_){
    console.log("lets do it")
}
if(hasProjects || available_){
    console.log("maybe i can")
}

for (i=1;i<6;i+=1){
    console.log(`Project ${i}`)
}

function greet(name) {
    console.log(`Hello, ${name}!`);
}

greet("Alya");
greet("Fred");

function getProgress(completed, total) {
return (completed / total) * 100;
}

const progress_ = getProgress(3, 5);
console.log(`${progress_}% complete`);

function makeLabel(title) {
const label = `Project: ${title}`;
return label;
}

const result = makeLabel("My Portfolio");
console.log(result);
// console.log(label); // ReferenceError

function double(value) {
return value * 2;
}

const doubleArrow = (value) => value * 2;

console.log(double(4)); // 8
console.log(doubleArrow(4)); // 8