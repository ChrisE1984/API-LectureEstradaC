import { movieFetch, createMovie, getById, updateMovie, deleteMovie } from "./api.js";

const status = document.getElementById("status");
const list = document.getElementById("movies");
const form = document.getElementById("movie-form");
const title = document.getElementById("title");
const director = document.getElementById("director");
const releaseYear = document.getElementById("year");
const rating = document.getElementById("rating");
const saveButton = document.getElementById("saveButton");
const cancelButton = document.getElementById("cancelButton");

//the id of the movie you're editing, or null when the form is adding a new one.
let editingID = null;

//get the one movie and then copying it's values into the form
const handleEdit = async (id) =>{

    try{
    const movie = await getById(id);

    //copy the value of the movie into the forms
    //filling in the blanks
    title.value = movie.title;
    director.value = movie.director;
    releaseYear.value = movie.releaseYear;
    rating.value = movie.value;

// remember which movie this is so the next submit sends a put
    editingID = movie.id;
    saveButton.textContent = "Save Changes";
    cancelButton.hidden = false;}
    catch (error){
        status.textContent = "Couldn't load that movie. Check the console"
        console.log(error);

    }
    
}

const handleDelete = async (id) => {
    try{await deleteMovie(id);
    loadMovies();
    }
    catch(error){
        status.textContent ="Couldn't locate that movie, please check the Console"
    }
}

//arrow functions do not need to be async
// need to build an li for each
const showMovies = (movies) => {
  list.textContent = "";
  //movies is the list, movie is the element inside the list
  movies.forEach((movie) => {
    console.log(movie);
    const item = document.createElement("li");
    item.classList.add("movie");

    const titleHeader = document.createElement("h2");
    titleHeader.textContent = `${movie.title} ${movie.releaseYear}`;

    const details = document.createElement("p");
    details.textContent = `${movie.director}, rating ${movie.rating}/10`;

    //each button remembers it's own movie ID
    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.addEventListener("click", () => handleEdit(movie.id));

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => handleDelete(movie.id));

    item.appendChild(titleHeader);
    item.appendChild(details);
    item.appendChild(editButton);
    item.appendChild(deleteButton);
    list.appendChild(item);
  });
};
//GET every movie and show them on the page
const loadMovies = async () => {
  try {
    const movies = await movieFetch();
    showMovies(movies);
    status.textContent = `${movies.length} movies`
  } catch (error) {
    //tell the user something went wrong, and put the details in the console
    status.textContent = "Couldn't load movies, please check Console";
  }
};

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  //this object becomes json body. it's shape matches CreateMovieDto
  const movie = {
    title: title.value,
    director: director.value,
    releaseYear: releaseYear.value,
    rating: rating.value,
  };

if(editingID === null){
    await createMovie(movie);
}
else{
    await updateMovie(editingID, movie);
}

  form.reset();
  await movieFetch();
});

loadMovies();
