body = document.body;
sectionFilms = document.getElementById("sectionFilms");
buttonLoad2024 = document.getElementById("load2024")
let pageAct = 1;
let loaded2024Films = 0;

async function getFilm () {
    const response = await fetch( `https://www.omdbapi.com/?apikey=8ca61b25&s=movie&y=2024&type=movie&page=${pageAct}`);
    let data = await response.json();
    console.log(loaded2024Films%10)
    for (let i = 0; i < 10; i++) {
        newFilmPreviewDiv = document.createElement("div");
        newFilmPreviewDiv.setAttribute("class", "filmPreview");

        newImageFilmDiv = document.createElement("div");
        newImageFilmDiv.setAttribute("class", "ImageFilm");

        newImg = document.createElement("img");
        newImg.setAttribute("src", data.Search[i].Poster);
        newImg.setAttribute("alt", `Poster du film ${data.Search[i].Title}`);

        newImageFilmDiv.appendChild(newImg)

        newInfosFilmDiv = document.createElement("div");
        newInfosFilmDiv.setAttribute("class", "InfosFilm");

        newP = document.createElement("p")
        newP.textContent = data.Search[i].Title

        newA = document.createElement("a")
        newA.textContent = "En savoir plus →"

        newInfosFilmDiv.appendChild(newP)
        newInfosFilmDiv.appendChild(newA)

        newFilmPreviewDiv.appendChild(newImageFilmDiv)
        newFilmPreviewDiv.appendChild(newInfosFilmDiv)

        sectionFilms.appendChild(newFilmPreviewDiv)
    }
    loaded2024Films += 3;
    pageAct += 1;
}

buttonLoad2024.addEventListener("click", getFilm)
