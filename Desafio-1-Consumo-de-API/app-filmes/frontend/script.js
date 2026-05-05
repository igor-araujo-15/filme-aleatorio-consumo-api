function buscarFilme() {
    fetch("https://api.themoviedb.org/3/movie/popular?api_key=03b2d2c767807f5405b51078e7d5cc53")
    .then(response => response.json())
    .then(data => {
        const numero = Math.floor(Math.random() * data.results.length);
        const filme = data.results[numero];

        document.getElementById("resultado").innerHTML = `
            <h2>${filme.title}</h2>
            <img src="https://image.tmdb.org/t/p/w500${filme.poster_path}" width="200">
            <p>${filme.overview}</p>
            
        `;
        
        console.log(filme);
    });

}