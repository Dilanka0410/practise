let apikey ="2259b83e"

function searchMovie(){
    let moviename = document.getElementById("movie").value;

    let url = "https://www.omdbapi.com/?apikey=" + apikey + "&t=" + moviename;

    let httpRequest = new XMLHttpRequest();

    httpRequest.open("GET", url);
    httpRequest.responseType = "json";
    httpRequest.send();

    httpRequest.onload = function(){
        let movie = httpRequest.response;

        console.log(movie);

        document.getElementById("title").innerText = movie.Title;
        document.getElementById("poster").src = movie.Poster;
        document.getElementById("plot").innerText = movie.Plot;
        document.getElementById("director").innerText = movie.Director;
    };
}