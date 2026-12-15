function addToSessionStorage (i, data) {
    sessionStorage.clear();
    sessionStorage.setItem("imdbID", data.Search[i].imdbID);
}

function addFilm (i, data, emplacement) {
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

    emplacement.appendChild(newFilmPreviewDiv)
}

export {addFilm}