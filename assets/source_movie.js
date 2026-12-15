const sectionMoviePart = document.getElementById("moviePart");
const divActorPart = document.getElementById("actorPart");

 async function initElmts () {
     let imdbID = sessionStorage.getItem("imdbID");
     const response = await fetch(`https://www.omdbapi.com/?apikey=8ca61b25&i=${imdbID}&plot=full`);
     const data = await response.json();
     if (data.Response === "True") {
         const newDivMoviePoster = document.createElement("div");
         newDivMoviePoster.setAttribute("class", "moviePoster");

         const newImg = document.createElement("img");
         newImg.setAttribute("src", data.Poster);

         newDivMoviePoster.appendChild(newImg);

         const newDivMovieInfos = document.createElement("div");
         newDivMovieInfos.setAttribute("class", "movieInfos");

         const newTitle = document.createElement("p");
         newTitle.textContent = data.Title;

         const newDivNoteGenre = document.createElement("div");
         newDivNoteGenre.setAttribute("class", "noteGenre");

         const newGenre = document.createElement("p");
         newGenre.textContent = data.Genre;

         const newNote = document.createElement("p");
         newNote.textContent = `| ${data.imdbRating} / 10`;

         newDivNoteGenre.appendChild(newGenre);
         newDivNoteGenre.appendChild(newNote);

         const newResume = document.createElement("p");
         newResume.textContent = data.Plot;

         newDivMovieInfos.appendChild(newTitle);
         newDivMovieInfos.appendChild(newDivNoteGenre);
         newDivMovieInfos.appendChild(newResume);

         sectionMoviePart.appendChild(newDivMoviePoster);
         sectionMoviePart.appendChild(newDivMovieInfos);

         const acteurs = data.Actors;
         const listeActeurs = acteurs.split(", ");

         const newUl = document.createElement("ul")
         listeActeurs.forEach(element => {
             const newLi = document.createElement("li")
             newLi.textContent = element
             newUl.appendChild(newLi)
         })

         divActorPart.appendChild(newUl)
     }
}

initElmts()