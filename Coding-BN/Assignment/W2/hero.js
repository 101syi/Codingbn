const backHomepage = document.querySelector(".back-homepage");
const heroProfileSection = document.querySelector("#hero-profile-section");
const displayHeroProfile = document.querySelector(".hero-profile");
const btnSave = document.querySelector(".btn-save");
const btnDelete = document.querySelector(".btn-delete");
btnDelete.classList.add("is-hidden");

const profileTopCard = document.querySelector(".profile-top-card");
const heroNameProfile = document.querySelector(".hero-name-profile");
const heroType = document.querySelector(".hero-type");
const heroTags = document.querySelector(".hero-tags");
const heroDesc = document.querySelector(".hero-desc-playstyle");
const noteArea = document.querySelector("#note-area");
const noteDisplay = document.querySelector(".note-display");

backHomepage.textContent = "<Back To Homepage>";
heroURL = new URLSearchParams(window.location.search);
heroID = heroURL.get("id");

let allherolist = [];
let keyNote = `hero_note_${heroID}`;

async function loadHeroes() {
    try {
        const response = await fetch("https://api.deadlock-api.com/v1/assets/heroes?only_active=true"); //"https://api.deadlock-api.com/v1/assets/heroes"
        if (!response.ok) throw new Error("Request failed");
        const heroes = await response.json();
        console.log(heroes);

        if (Array.isArray(heroes)) {
            allherolist = heroes;
        } else {
            allherolist = [];
        }

        const herolist = allherolist.find((hero) => String(hero.id) === String(heroID));
        console.log("herolist",herolist);

        if(heroID > allherolist.length){
            profileTopCard.innerHTML = `<p>Deadlock</p>
                                        <p>Hero Not Found</p>`;
        }else{
            displayHero(herolist);
        }
        
        console.log("heroIDcontent", herolist.id);
        console.log("allherolist",herolist);
        
    } catch (error) {
        console.log("Could not load heroes. Try again.");
    } finally {
        console.log("Pick a Hero");
    }      
}

function displayHero(character){
    console.log("displayHero-test");
    displayHeroProfile.innerHTML = `<div class="display-hero">
                                        <img src=${character.images.icon_hero_card_webp} alt=${character.name}>
                                    </div>`;
    console.log("displayHero");

    heroNameProfile.textContent = `${character.name}`;
    heroType.textContent = `${character.hero_type}`;
    heroTags.innerHTML = character.tags
        .map((tag)  => `<p class="hero-tag-list">${tag}</p>`)
        .join("");
    heroDesc.textContent = `${character.description.playstyle}`;
}

function displayHeroNote() {
    const savedNote = localStorage.getItem(keyNote);
    console.log("savedNote",savedNote);
    
    if (savedNote !== null) {
        noteDisplay.textContent = savedNote;
        btnDelete.classList.remove("is-hidden");
    }else{
        noteDisplay.textContent = "";
        btnDelete.classList.add("is-hidden");
    }
}

/*---START SCRIPTS---*/
loadHeroes();
displayHeroNote();

window.addEventListener("pageshow", () =>{
    if (noteArea){
        noteArea.value="";
    }
});

profileTopCard.innerHTML = `<p>Deadlock</p>
                            <p>Hero #${heroID}</p>`;

btnSave?.addEventListener("click", () => {
    console.log(`inputSave`);
    localStorage.setItem(keyNote, noteArea.value);
    displayHeroNote();
    noteArea.value="";
});

btnDelete?.addEventListener("click", () => {
    console.log(`noteDelete`);
    localStorage.removeItem(keyNote);
    displayHeroNote();
});


