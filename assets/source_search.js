const body = document.body;
const sectionSearchResults = document.getElementById("sectionSearchResults");
const searchInput = document.getElementById("searchInput");
const buttonLoad = document.getElementById("loadButton");
let searchTimeout;
let pageAct = 1;
let ActElmtRech = "";

function addToSessionStorage (i, data) {
    sessionStorage.clear()
    sessionStorage.setItem("imdbID", data.Search[i].imdbID)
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

    sectionSearchResults.appendChild(newFilmPreviewDiv)
}
async function searchFilm(elmtRecherche) {
    pageAct = 1;
    ActElmtRech = elmtRecherche;
    sectionSearchResults.innerHTML = "";
    if (elmtRecherche === "") {
    } else {
        const response = await fetch(`https://www.omdbapi.com/?apikey=8ca61b25&s=${elmtRecherche}`);
        let data = await response.json();
        console.log(data)
        if (data.Response === "True") {
            for (let i = 0; i < data.Search.length; i++) {
                addFilm(i, data)
            }
            pageAct += 1;
        }
    }
}

async function loadMore() {
    console.log(pageAct)
    if (ActElmtRech === "") {
    } else {
        const response = await fetch(`https://www.omdbapi.com/?apikey=8ca61b25&s=${ActElmtRech}&page=${pageAct}`);
        let data = await response.json();
        console.log(data)
        if (data.Response === "True") {
            for (let i = 0; i < data.Search.length; i++) {
                addFilm(i, data)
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


