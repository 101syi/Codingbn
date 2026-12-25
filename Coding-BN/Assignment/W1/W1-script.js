const visitor_name = prompt("what is your name?");
const visitor_game = prompt("what is your game addiction?");
const visitor_position = prompt("what is your game rank?");
const project_number = prompt("type a number:");
const skill_name = prompt("HTML or CSS");
//--------------------------------------------------------------
console.log("--- VISITOR SECTION ---");
const visitCard = document.querySelector("#visit-card");
const visitorNameEl = document.querySelector("#visitor-name");
const visitorPositionEl = document.querySelector(".visitor-position");
const visitorGameEl = document.querySelector(".visitor-game");

function isEmpty(value) {
  return value == null || value.trim() === "";
}

if (isEmpty(visitor_name)) {
  visitCard.hidden = true;
} else {
  visitCard.hidden = false;
  visitorNameEl.textContent = `Hello ${visitor_name.trim()}!`;

  visitorPositionEl.textContent = isEmpty(visitor_position) || isEmpty(visitor_game)
    ? ""
    : `You are struggling in ${visitor_position.trim()} rank in ${visitor_game.trim()}. Try better!`;

  visitorGameEl.textContent = isEmpty(visitor_game)
    ? ""
    : `Game addiction: ${visitor_game.trim()}`;
}

const projectNumber = document.querySelector(".project-name");
if(project_number == 0){
    projectNumber.textContent = `NOTICE: Time to build your first project`;
    console.log(`Time to build your first project`);
}else{
    projectNumber.textContent = "NOTICE: You have projects to showcase";
    console.log("You have projects to showcase");
}
//--------------------------------------------------------------
console.log("--- WELCOME SECTION ---");
const btnMessage = document.querySelector("#btn-message");
const inputMessage = document.querySelector("#input-message");

let isButtonMessage = false;
let isInputMessage = "";

inputMessage.addEventListener("input", () =>{
  isInputMessage = document.querySelector("#input-message").value.trim() !== ""; 
});

btnMessage.addEventListener("click", () => {
  isButtonMessage = !isButtonMessage;
  btnMessage.classList.toggle("active", isButtonMessage);

  if(isButtonMessage && isInputMessage) {
    messageDisplay = document.querySelector("#input-message").value;
    console.log(messageDisplay);
    document.querySelector(".display-message").textContent = `Message: ${messageDisplay}`; 

  }
});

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

// greeting.classList.toggle("highlight");
//--------------------------------------------------------------
console.log("--- PROGRESS SECTION ---");

localStorage.setItem("setting-theme", "darkMode");
const savedTheme = localStorage.getItem("setting-theme");
localStorage.removeItem("setting-theme");

const buttonDark = document.querySelector("#btn-dark");
buttonDark.addEventListener("click", function() {
    const isDark = document.body.classList.toggle("darkMode");
    localStorage.setItem(
        "setting-theme",
        isDark ? "darkMode" : "lightMode"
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

function trafficColor(input, classInput){
  input.addEventListener("input", () =>{
    classInput.classList.remove("traffic-red", "traffic-yellow", "traffic-green");
    const val = Number(input.value);
    console.log(`number: ${val}, ${input}`);

    if(val>=0 && val<=50){
      classInput.classList.add("traffic-red");
      console.log("red");
    }
    if(val>50 && val<=80){
      classInput.classList.add("traffic-yellow");
      console.log("yellow");
    }
    if(val>80 && val<=100){
      classInput.classList.add("traffic-green");
      console.log("green");
    }
  });}

const classSection = document.querySelector(".traffic-light");
const inputTraffic = document.querySelector("#input-traffic");
console.log(`input: ${inputTraffic}`)
progressIndicator = trafficColor(inputTraffic, classSection);
//--------------------------------------------------------------
console.log("--- PROJECT SECTION ---");
fullProject = [
  {name:"Sustainable Website: CTRL+P", desc:"DESCRIPTION 1", link:"https://ctrlp.vercel.app/", category:"volunteer"},
  {name:"Website Building: What's In Brunei", desc:"DESCRIPTION 2", link:"https://whats-in-brunei.vercel.app/", category:"personal"},
  {name:"Lost & Found Photo Matcher", desc:"DESCRIPTION 3", link:"https://whats-in-brunei.vercel.app/", category:"new idea"},
  {name:"Weekend Lemonade Stand Planner", desc:"DESCRIPTION 4", link:"https://whats-in-brunei.vercel.app/", category:"new idea"},
]

fullGallery = [
  {alt_text:"blue 1", img:"https://t4.ftcdn.net/jpg/06/07/15/45/360_F_607154571_OpIJsl9NIQjKHZEVPHOkcaqCpEyxp0xh.jpg"},
  {alt_text:"blue 2", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlllGKqRJUgmgX7I8l70mjOTUz_vR40PRBerkh8K_v7w&s=10"},
  {alt_text:"blue 3", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQotyPCRN6g-c9dmeChv75LmzZcK1p5roHVWdGZT_UTyA&s=10"},
  {alt_text:"blue 4", img:"https://t4.ftcdn.net/jpg/06/07/15/45/360_F_607154571_OpIJsl9NIQjKHZEVPHOkcaqCpEyxp0xh.jpg"},
  {alt_text:"blue 5", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlllGKqRJUgmgX7I8l70mjOTUz_vR40PRBerkh8K_v7w&s=10"},
  {alt_text:"blue 6", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQotyPCRN6g-c9dmeChv75LmzZcK1p5roHVWdGZT_UTyA&s=10"},
]

const projectClassSection = document.querySelector(".projects");
const projectSection = fullProject.map((project) => {
  console.log(project.name);
  
  return `<div class="project-desc">${project.name}
            <p>${project.desc}</p>
            <a href= ${project.link}>Visit Website</a>
          </div>`;
});
projectClassSection.innerHTML = projectSection.join("");

const galleryClassSection = document.querySelector(".project-item");
const gallerySection = fullGallery.map((gallery) => {
  console.log(gallery.alt_text);
  
  return `<img src = ${gallery.img} alt = ${gallery.alt_text}>`;
});
galleryClassSection.innerHTML = gallerySection.join("");
//--------------------------------------------------------------
console.log("--- SKILL SECTION ---");
mainSkill = [
  "Microsoft Excel", "Data Management",
  "Web-Article", "Multi-Lingual",
]

const Qskill = mainSkill.length;
document.querySelector(".q-skill").textContent = `Skills (${Qskill})`;

let fullTalent = "";
const skillItemSection = document.querySelector(".skill");
/*for (const talent of mainSkill){ //"of" give array content 
  fullTalent += `<div class="skill-item">${talent}</div>`;

  console.log(talent)
}
skillItemSection.innerHTML += fullTalent;
*/
const skillSection = mainSkill.map((talent) => {
  console.log(talent);
  
  return `<div class="skill-item">${talent}</div>`;
});
skillItemSection.innerHTML = skillSection.join("");


// for (const talent in mainSkill){ //"in" give integer
  // console.log(talent)
// }
const skill = document.querySelector(".skill-script")
const skill2 = document.querySelector(".skill-name")
for(i=1; i<=3; i+=1){
    console.log(`Project ${i}`);
    skill.innerHTML += `Project ${i}`;
    
}

function showSkill(skill_name) {
    skill2.textContent = `I am learning ${skill_name}`; 
    console.log(`${skill2.textContent}`);
    
    return skill2.textContent;
}

showSkill(skill_name);



//use object for project, use filter to show selected project
//filter with button
//button & message
//progress, percentage, color, coordinator
//highlight message by selction