const sectionSearchResults = document.getElementById("sectionSearchResults");
const searchInput = document.getElementById("searchInput");
const buttonLoad = document.getElementById("loadButton");
let searchTimeout;
let pageAct = 1;
let ActElmtRech = "";
import {addFilm} from "./multiple_use_function.js";

async function searchFilm(elmtRecherche) {
    pageAct = 1;
    ActElmtRech = elmtRecherche;
    sectionSearchResults.innerHTML = "";
    if (elmtRecherche === "") {
    } else {
        const response = await fetch(`https://www.omdbapi.com/?apikey=8ca61b25&s=${elmtRecherche}`);
        let data = await response.json();
        if (data.Response === "True") {
            for (let i = 0; i < data.Search.length; i++) {
                addFilm(i, data, sectionSearchResults)
            }
            pageAct += 1;
        }
    }
}

async function loadMore() {
    if (ActElmtRech === "") {
    } else {
        const response = await fetch(`https://www.omdbapi.com/?apikey=8ca61b25&s=${ActElmtRech}&page=${pageAct}`);
        let data = await response.json();
        if (data.Response === "True") {
            for (let i = 0; i < data.Search.length; i++) {
                addFilm(i, data, sectionSearchResults)
            }
            pageAct += 1;
        }
    }
}

searchInput.addEventListener("input", () => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => searchFilm(searchInput.value.trim()), 300);
})

buttonLoad.addEventListener("click", loadMore);


