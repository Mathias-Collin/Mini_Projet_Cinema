const sectionFilms = document.getElementById("sectionFilms");
const buttonLoad2024 = document.getElementById("load2024");
let pageAct = 1;
import {addFilm} from "./multiple_use_function.js";

function add3FirstFilms (listFilms) {
    listFilms.forEach(async (element) => {
        const response = await fetch( `https://www.omdbapi.com/?apikey=8ca61b25&s=${element}`);
        const data = await response.json();
        if (data.Response === "True") {
            addFilm(0, data, sectionFilms);
            }
    })
}
async function getFilm () {
    const response = await fetch( `https://www.omdbapi.com/?apikey=8ca61b25&s=movie&y=2024&type=movie&page=${pageAct}`);
    let data = await response.json();
    if (data.Response === "True") {
        for (let i = 0; i < data.Search.length; i++) {
            addFilm(i, data, sectionFilms);
        }
        pageAct += 1;
    }
}

buttonLoad2024.addEventListener("click", getFilm);

add3FirstFilms(["Dune: Part Two", "Star Wars: Episode III", "The Hunger Games"])

