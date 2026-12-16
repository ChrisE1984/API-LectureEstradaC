//Data Services, Every fetch in our APi lives in this file.
//It only talks to the server, it never touches the page.

const baseURL = "http://localhost:5200/api/movie"

export const movieFetch= async () =>{
    const response = await fetch(baseURL);

    if(!response.ok){
        throw new Error(`GET failed: ${response.status}`)
    }
    const data = await response.json();

    return data;
}

export const createMovie = async (movie) =>{
    const response = await fetch(baseURL + "/addmovie", {
        method: "POST",
        // thell the api the body is JSON
        headers: {"Content-type": "application/json"},
        //fetch sends text, so turn the object into a json string
        body: JSON.stringify(movie)
    })
    //alway check the status code 
    if(!response.ok){
        throw new Error(`POST failed": ${response.status}`);
    }
    const data = await response.json();
    return data;

}

export const getById = async (id) =>{
    const response = await fetch(`${baseURL}/getbyid/${id}`)
    if(!response.ok){
        throw new Error(`GET failed: ${response.status}`)
    }
    const data = await response.json();
    return data;
}

export const updateMovie = async(id, movie) =>{
    const response = await fetch(`${baseURL}/update/${id}`,{
        method: "PUT",
        headers:{"Content-type": "application/json"},
        body: JSON.stringify(movie)
    })
    if(!response.ok){
        throw new Error(`PUT Failed: ${response.status}`)
    }
    const data = await response.json;
    return data;
}

export const deleteMovie = async (id) =>{
    const response = await fetch (`${baseURL}/delete/${id}`, {
        method:"DELETE"
    })
    if (!response.ok){
        throw new Error(`DELETE failed: ${response.status}`)
    }
}

