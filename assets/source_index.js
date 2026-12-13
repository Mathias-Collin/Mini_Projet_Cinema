body = document.body

async function getFilm () {
    const response = await fetch("https://www.omdbapi.com/?apikey=8ca61b25&s=transformers")
    const data = await response.json();
    let number = parseInt(Math.random()*100)
    console.log(data.Search)
}

getFilm()