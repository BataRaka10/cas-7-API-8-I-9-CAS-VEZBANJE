
// * Tamplates: jsx fajlovi(header, footer...) 
// * Snipets: mali delovi koda

// * className="w-100" = 100% sirine elementa

// * prop da prosledimo: da uhvatimo: ({movie}), prop da prihvata podatke *
// ** MovieCard = samo  da prikaze podatke **
const MovieCard = ({movie}) => {
    // konzollog single movie(movie)
    // console.log(movie)
    // console.log(movie, "movie card")

    return (
        <>
            {/* <img src={movie.Poster} alt="" />
            <h3>{movie.Title}</h3>
            <p>{movie.Plot}</p> */}

            {/* cas 9 *** */}

            <div className="col-3 p-2">
                <img className="w-100" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRL1n1X_lWLKIG20xrZBJV7Sms7ZqxvK58OaTZAdbkUG23llQ0DE1aVrzOkaRHSoMJVBO7YyHxWT_kqmLqrM_XBvi4axbZu_tcoyboNrVx-&s=10" alt="" />
                <h3>test</h3>
                <p>123</p>
            </div>

            {/* <div className="col-4 p-2 text-white">
                <img className="w-100" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRL1n1X_lWLKIG20xrZBJV7Sms7ZqxvK58OaTZAdbkUG23llQ0DE1aVrzOkaRHSoMJVBO7YyHxWT_kqmLqrM_XBvi4axbZu_tcoyboNrVx-&s=10" alt="" />
                <h3>test</h3>
                <p>123</p>
            </div> */}

            {/* <div className="col-4 p-2">
                <img className="w-100" src={movie.Poster} alt="" />
                <h3>{movie.Title}</h3>
                <p>{movie.Plot}</p>
            </div> */}

            {/* <div className="col-4 p-2 text-white">
                <img className="w-100" src={movie.Poster} alt="" />
                <h3>{movie.Title}</h3>
                <p>{movie.Year}</p>
            </div> */}

            {/* <div className="col-4 p-2 text-white"> */}
                {/* <img className="w-100" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRL1n1X_lWLKIG20xrZBJV7Sms7ZqxvK58OaTZAdbkUG23llQ0DE1aVrzOkaRHSoMJVBO7YyHxWT_kqmLqrM_XBvi4axbZu_tcoyboNrVx-&s=10" alt="" />
                <h3>test</h3>
                <p>123</p> */}
                {/* <img src={movie.Poster} alt="" className="w-100" />
                <h3>{movie.Title}</h3>
                <p>{movie.Plot}</p>
            </div> */}
        </>
    )
}

export default MovieCard;