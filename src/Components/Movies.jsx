import { useEffect, useState } from "react"
import axios from "axios"
import MovieCard from "../Templates/Snipets/MovieCard"

// * kada se klike na search movie refreshuje -> submitovace celu formu / zaustavimo da ne rifreshuje stranu -> type="button"

// * e.currentTarget.value -> value koji mi imamo

// *** onInput={ (e) => setMovieName(e.currentTarget.value -> kada se svaki put ukuca nesto: mi cemo setovati movieName sa tom vrednoscu koju je krisnik uneo ***

// * const [movieName, setMovieName] = useState() -> napravili smo state koji ce drzati ime tog filma ***

// ** zasto se nije odma desilo: kad se radi axios poziv on to radi asinhrono

// * radimo pretragu na osnovu movie name

// * DOMACI: cim se ocita stranica u konzoli ispisati da pokusa da nadje Lord of the rings / treba da pozovemo api i da nadje sve filmove Lord of the rings


// * resenje: da default ste bude: seState("Lord of the rings");

// * lord of the rings na page load (kada se ocita srtanica) resenje: useState("Lord of the rings")


// * useEfect = uloga mi je da se neki kod izvrsi, kada se ta kmoponenta renderuje, kada je zavrseno to renderovanje -> tada taj kod treba da se izvrsi(page load u javascripti) 

// menja state ona se renderuje: dobijamo infilte loop / resenje use efect

// ** re-renderovanje: kada god dodje do promene neke komponente: na primer: da se promenio state -> ta kmoponenta se re-rendeuje

/**
 * * U reactu po defautu nam je ukljucen: stict mode (striktni mod): uloga strikt mo da je da sve sto mi uradimo, on uradi jos jednom, primer: pozivanje api -> on ce jos jednom da pozove api -> cisto da se uveri da je react kod funkcionise
 * 
 * 
 *  useEffect( () => {
        searchMovieByTitle();
    }, []);
  **  u [] -> se stavlja(prosledjuje) metoda koja se poziva na renderovanje
 * 
 */

// vezba: na search movie pretraga da es promeni slika

/**
 * * domaci: izvestiti kod u jednu komponentu: 
 *
 *  <img src={movieData.Poster} alt="" />
 *  <h3>{movieData.Title}</h3>
 *  <p>{movieData.Plot}</p>
 * 
 */

const Movies = () => {

    // * text: text za movieName / napravili smo state koji ce nam drzati ime tog filma: setMovieName *
    // const [movieName, setMovieName] = useState();
    // const [movieName, setMovieName] = useState();

    // * resenje: treba da pokazemo: lord of the rings filmove na page load-u (da to bude default) -> da bude default: useState("Lord of the rings") -> da prvi put kada se ocita komponenta da pozove * !
    const [movieName, setMovieName] = useState("Lord of the rings");
    // const [movieName, setMovieName] = useState("Lord of the rings");

    // * resenje: na search movie pretraga da se promeni slika *
    const [movieData, setMovieData] = useState({});
    // const [movieData, setMovieData] = useState({}); // {} = prazan objekat

    // * metoda: funkcija **
    const searchMovieByTitle = () => {
        // console.log("Hello World")
        console.log(movieName)

        // * DOMACI: cim se ocita stranica u konzoli ispisati da pokusa da nadje Lord of the rings / treba da pozovemo api i da nadje sve filmove Lord of the rings

        // ** umesto Terminator ide movieName: zbog pretrage na osnovu: movieName koji smo mi uneli ***
        // https://www.omdbapi.com/?t=Terminator

        axios.get(`${import.meta.env.VITE_OMDBAPI_URL}?t=${movieName}&apikey=${import.meta.env.VITE_OMDBAPI_KEY}`)

        // axios.get(`${import.meta.env.VITE_OMDBAPI_URL}?t=${movieName}&apikey=${import.meta.env.VITE_OMDBAPI_KEY}`)
            // * resenje: za movieData **
            // * response vec dobijamo od servera, i umesto console.log,  setMovieData
            // ** -> kada doijem oodgovor od servera (response): mi hocemo da podesimo kao: movieData !***
            .then(response => setMovieData(response.data))
            // .then(response => console.log(response))
            // .then(response => console.log(response.data))
            // .then(response => setMovieData(response.data))
            // .then(response => console.log(response))
    }

    // * useEfect = uloga mi je da se neki kod izvrsi, kada se ta kmoponenta renderuje, kada je zavrseno to renderovanje --> tada taj kod treba da se izvrsi(page load u javascripti) 

    // ** uloga useEffect: jeste da izvrsi neki kod na pageload ili kada komponenta renderovanje **

    // ** mi ucitamo komponentu: mi promenimo state, ona se ponovo renderovanje(iz pocetka se izvrsava) i tako ide u krug: menja state: ona se reneruje, menja state ona se renderovanje(i tako ide u krug infite loop) ** ! 

    // *** -> ako mi ne zelimo da se neso ne izvrsi 100 puta, vec samo jednom = useEfect() -> uloga mi je da: se neki kod izvrsi kada se ta komponenta renderouje: kada je zavrseno to renderovanje, tada taj kod treba da se izvrsi(page load) *** !

    useEffect( () => {
        searchMovieByTitle();
    }, []);

    // * useEfect = uloga mu je da se neki kod izvrsi, kada se ta kmoponenta renderuje, kada je zavrseno to renderovanje -> tada taj kod treba da se izvrsi(page load u javascripti) ili ti kada se komponenta renderuje **

    // * Kako se pise:
    // useEffect( () => {
    //     searchMovieByTitle();
    // }, []); // * prazni array[]  -> * u prevodu: treba da prosledimo metodu koja se poziva da renderuje / * ako zelimo da se nesto izvrsi samo jednom: staviti  prazan array[] * !

    // * pozivanje nase metode: metoda cita iz steta: rekli smo da je defaultni state: useState("Lord of the rings") / ** on po defaultu podesava lord of the rings poziva api / prvi put kada se ocita ova komponenta da pozove! **
    // searchMovieByTitle();
    // searchMovieByTitle();

    // * nasa meteoda cita iz statea: po defaultui podesava:  useState("Lord of the rings", on po defaultu podesava "Lord of the rings") **
    // searchMovieByTitle(); // pozivanje metode
    // searchMovieByTitle()

    // ** onInput={ (e) => setMovieName(e.currentTarget.value)} = SVASKI PUT KADA SE UKUCA NESTO MI CE MO SETOVATI movieName sa tom vrednoscu koju je korisnik uneo, kada radi pretragu on ce raditi na osnovu toga **
    return (
        <>
            <form>
                <input type="text" onInput={ (e) => setMovieName(e.currentTarget.value)} />
                <button type="button" onClick={searchMovieByTitle} >Search movie</button>
            </form>

            {/* resenje */}
            {/* <img src={movieData.Poster} alt="" />
            <h3>{movieData.Title}</h3>
            <p>{movieData.Plot}</p> */}

            {/* movieCard: za pokazivanje podataka , preko propa prihvata podatke ({movie}) , pozovemo movieCard i prosledimo informacije  */}
            
            <MovieCard movie={movieData} />
            {/* <MovieCard movie={movieData} /> */}
        </>
    )
}

export default Movies;