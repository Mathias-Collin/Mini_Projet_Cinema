const body = document.body;
const sectionFilms = document.getElementById("sectionFilms");
const buttonLoad2024 = document.getElementById("load2024");
let pageAct = 1;

function addToSessionStorage (i, data) {
    sessionStorage.clear();
    sessionStorage.setItem("imdbID", data.Search[i].imdbID);
}

function addFilm (i, data) {
    const newFilmPreviewDiv = document.createElement("div");
    newFilmPreviewDiv.setAttribute("class", "filmPreview");

    const newImageFilmDiv = document.createElement("div");
    newImageFilmDiv.setAttribute("class", "ImageFilm");

    const newImg = document.createElement("img");
    newImg.setAttribute("src", data.Search[i].Poster);
    newImg.setAttribute("alt", `Poster du film ${data.Search[i].Title}`);

    newImageFilmDiv.appendChild(newImg)

    const newInfosFilmDiv = document.createElement("div");
    newInfosFilmDiv.setAttribute("class", "InfosFilm");

    const newP = document.createElement("p")
    newP.textContent = data.Search[i].Title

    const newA = document.createElement("a")
    newA.textContent = "En savoir plus →"
    newA.setAttribute("href", "../pages/movie.html")
    newA.addEventListener("click",() => {addToSessionStorage(i, data)})

    newInfosFilmDiv.appendChild(newP)
    newInfosFilmDiv.appendChild(newA)

    newFilmPreviewDiv.appendChild(newImageFilmDiv)
    newFilmPreviewDiv.appendChild(newInfosFilmDiv)

    sectionFilms.appendChild(newFilmPreviewDiv)
}

function add3FirstFilms (listFilms) {
    console.log(listFilms)
    listFilms.forEach(async (element) => {
        console.log(element)
        const response = await fetch( `https://www.omdbapi.com/?apikey=8ca61b25&s=${element}`);
        const data = await response.json();
        console.log(data)
        if (data.Response === "True") {
            addFilm(0, data);
            }
    })
}
async function getFilm () {
    const response = await fetch( `https://www.omdbapi.com/?apikey=8ca61b25&s=movie&y=2024&type=movie&page=${pageAct}`);
    let data = await response.json();
    if (data.Response === "True") {
        for (let i = 0; i < data.Search.length; i++) {
            addFilm(i, data);
        }
        pageAct += 1;
    }
}

buttonLoad2024.addEventListener("click", getFilm);

add3FirstFilms(["Dune: Part Two", "Star Wars: Episode III", "The Hunger Games"])

