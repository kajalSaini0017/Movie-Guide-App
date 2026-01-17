const main = document.querySelector(".main");

function MovieCardCreate(val) {
  
  main.innerHTML = "";
  
  val.forEach((movie) => {
    
    if (movie.Poster && movie.Poster !== "N/A" &&
      movie.Actors && movie.Actors !== "N/A" &&
      movie.Released && movie.Released !== "N/A")
       {
  
      //create card of movies//
      
      const divone = document.createElement("div");
      divone.classList.add("Movie-card");
      
      const divTwo = document.createElement("div");
      divTwo.classList.add("img");
      
      const image = document.createElement("img");
      image.src = `${movie.Poster}`;
      image.alt = "Movie Poster";
      
      const divthree = document.createElement("div");
      divthree.classList.add("text");

      const divfour = document.createElement("div");
      divfour.classList.add("text-title");
      
      const h2 = document.createElement("h2");
      h2.textContent = `${movie.Title}`;
      
      const p = document.createElement("p");
      p.innerHTML = `Rating : <span>${movie.imdbRating}</span>`;
      
      const divfive = document.createElement("div");
      divfive.classList.add("text-button");
      
      divfive.innerHTML = `<button>Action</button>
      <button>Advencture</button><button>thriler</button>`;
      
      const p1 = document.createElement("p");
      p1.innerHTML = `Released Date : <span>${movie.Released}</span>`;

      const p2 = document.createElement("p");
      p2.innerHTML = `Director : <span>${movie.Director}</span>`;
      
      const p3 = document.createElement("p");
      p3.innerHTML = `Cast : <span>${movie.Actors}</span>`;
      
      const p4 = document.createElement("p");
      p4.innerHTML = `Plot : <span>${movie.Plot}</span>`;

      //append//

      divone.append(divTwo, divthree);
      
      divTwo.append(image);
      
      divthree.append(divfour, p1, p2, p3, p4);
      
      divfour.append(h2, p, divfive)
      
      main.append(divone);
    }

  })
}

function mesgShow(msg) {

  main.innerHTML = `<h1>${msg}</h1>`;

}

async function MovieFetch(MovieName) {
  const APIKEY = "a3d21547";

  try {

    const url = `http://www.omdbapi.com/?apikey=${APIKEY}&s=${MovieName}`;
    const response = await fetch(url);

    const detail = await response.json();

    if (detail.Response === "True") {
      const movies = detail.Search;

      const detailedMovie = await Promise.all(
        movies.map(async (mov) => {

          const data = await fetch(`http://www.omdbapi.com/?apikey=${APIKEY}&i=${mov.imdbID}`);
          return await data.json();

        })

      );

      MovieCardCreate(detailedMovie);
    }
    else {

      mesgShow(`No movies found for ${MovieName}`);

    }
  } catch (error) {

    mesgShow(`Something went wrong. try again!`)

  }

}

const start = document.querySelector(".h1fetch");
const input = document.querySelector(".text-input");
const btn = document.querySelector(".btn");

btn.addEventListener("click", () => {

  start.textContent = "Fetching Movies...";
  const MovieName = input.value;

  MovieFetch(MovieName);
})

const trending = ["avengers","batman","harry potter","spider"];

window.addEventListener("DOMContentLoaded",()=>{

  const random=trending[Math.floor(Math.random()* trending.length)];
  start.textContent = "Trending Movies...";

  MovieFetch(random);
});

// ENTER PRESS SEARCH

input.addEventListener("keydown", (e) => {
  
  if (e.key === "Enter") {

    start.textContent = "Fetching Movies...";
    MovieFetch(input.value);
  }

});

// LIVE SEARCH FUNCTION (Debounce)

function debounce(func, delay) {
  
  let timer;
 
  return function () {
    clearTimeout(timer);
    timer = setTimeout(() => func(), delay);
 
  };

}

// LIVE SEARCH → Type karte hi movies show

input.addEventListener("input", debounce(() => {
  
  const MovieName = input.value.trim();
 
  if (MovieName.length > 2) {
    start.textContent = "Fetching Movies...";
    MovieFetch(MovieName);
 
  }

}, 500));
