const displayHeroGrid = document.querySelector("#hero-grid");
const searchBar = document.querySelector(".search-bar");
const inputSearch = document.querySelector(".input-search");
const btnSearch = document.querySelector(".btn-search");
const btnClear = document.querySelector(".btn-clear");
const searchError = document.querySelector(".search-error");
const heroCard = document.querySelector(".hero-card");

searchError.textContent ="";
let herolist=[];
let allherolist=[];

async function loadHeroes() {
    try {
        const response = await fetch("https://api.deadlock-api.com/v1/assets/heroes?only_active=true"); //"https://api.deadlock-api.com/v1/assets/heroes"
        if (!response.ok) throw new Error("Request failed");
        const heroes = await response.json();
        
        herolist = heroes;
        allherolist = heroes;
        displayHero(heroes);
        return heroes;
    } catch (error) {
        console.log("Could not load heroes. Try again.");
    } finally {
        console.log("Pick a Hero");
    }      
}

function displayHero(herolist){
    displayHeroGrid.innerHTML = herolist
        .map((character)  => `<div class="display-hero hero-hover">
                                <p class="hero-name">${character.name}</p>
                                <img src=${character.images.icon_hero_card_webp} alt=${character.name}>
                                <a class="hero-details hero-name" href= "hero.html?id=${character.id}"> View Details </a>
                            </div>`)
        .join("");
    console.log("displayHero");

    heroCard.textContent = `${herolist.length} of ${allherolist.length} heroes displayed`;
}

function heroSearch(herolist, inputSearch){  
    const searchHeroName = (inputSearch ?? "").trim().toLowerCase();
    console.log(`searchHero ${searchHeroName}`);
    const herolistFilter = searchHeroName ? 
        herolist
        .filter((character) => character.name.toLowerCase().includes(searchHeroName))
    : herolist;
    console.log("herolistFilter", herolistFilter);

    if (herolistFilter.length === 0){
        searchError.textContent =`Hero Not Found`;
        console.log("Hero Not Found");
    };
    
    displayHero(herolistFilter);
    console.log("displayHeroSearch", herolistFilter);
    
    console.log("searchHero");
}

/*---START SCRIPTS---*/
window.addEventListener("pageshow", () =>{
    if (inputSearch){
        inputSearch.value="";
    }
});

loadHeroes();

searchBar?.addEventListener("submit", (e) => {
    e.preventDefault();
    console.log(`inputSearch ${inputSearch.value}`);
    heroSearch(herolist, inputSearch?.value);
});

searchBar?.addEventListener("reset", () => {
    console.log(`inputClear`);
    inputSearch.value = "";
    searchError.textContent ="";
    heroSearch(herolist, inputSearch?.value);
})

//



