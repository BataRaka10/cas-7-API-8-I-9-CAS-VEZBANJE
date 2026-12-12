import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import axios from 'axios'
import Movies from './Components/Movies'
import MovieCard from './Templates/Snipets/MovieCard'

//  * 9 cas.
import Navigation from './Templates/Snipets/Navigation'
import "bootstrap/dist/css/bootstrap.min.css"
import Footer from './Templates/Snipets/Footer'
import Search from './Components/Search'
import SearchResuts from './Templates/SearchResults'


// * vezba: kako se preko bootstrapa ovde dodaje container !
// * vezba: napraviti footer
// * vezba: navigacija dark tema
// * domaci: da napisemo jednu metodu koja kada se klikne na search da nam ispise sta mi trazimo / 1.korak pretraga koja ce pretraziviti rezultate ***

// * sledeci korak: da mi prvo prikazemo Serch rezultate

// * primer api poziva
// * https://www.omdbapi.com/?t=Terminator&apikey=b676ab91

// .env -> odnosi se na fajl = VITE - i iz njega izvuci: VITE_OMDBAPI_KEY
// REACT_APP_OMDBAPI_KEY -> izvuci iz njega REACT_APP_OMDBAPI_KEY

const apiKey = import.meta.env.VITE_OMDBAPI_KEY

const apiUrl = import.meta.env.VITE_OMDBAPI_URL

console.log(apiKey)
console.log(apiUrl)

// * sa fetch -> mi pozivamo api ***

// ** GET METODA kada imamo ovako vidljive (expose)?t=Terminator&apikey=b676ab91

fetch("https://www.omdbapi.com/?t=Terminator&apikey=b676ab91")
     // * hvatamo response ili ti odgovor koji dobija nazad -> u prvovim than console.log(response) ->  dobijamo ugrubo podatke !
    
    // * u prvom then -> mi poretvoramo taj odgovor koji smo mi dobili u JSON
    // .then(response => console.log(response))
    .then(response => response.json() ) // da poretvorimo odgovor u JSON

    // * mi sa drugim then: samo ispisujemo odgovor (te podatke) JSON
    .then(jsonResponse => console.log(jsonResponse))


// ** Domaci: da ovaj poziv preko fetch -> pretvorimo da ide preko axios

axios.get("https://www.omdbapi.com/?t=Terminator&apikey=b676ab91")
    // .then(response => console.log(response))
    .then(response => console.log(response.data))
    .catch(error => console.log(error))


// * vezba: imamo stavari u .emv i url i api key "https://www.omdbapi.com/?t=Terminator&apikey" -> da promenimo da ne poziva ovako https://www.omdbapi.com/? axios -> vec da iz .env povlaci te podatke, ne smemo da imamo nigde kljuc od apija vec koristeci .env izvucemo ove podatke https://www.omdbapi.com/ /// u axios pozivo treba da promenimo sve iz .env https://www.omdbapi.com/?t=Terminator&apikey=7b676ab91

axios.get(import.meta.env.VITE_OMDBAPI_URL+"?t=Terminator&apikey="+import.meta.env.VITE_OMDBAPI_KEY)

console.log(import.meta.env.VITE_OMDBAPI_URL+"?t=Terminator&apikey="+import.meta.env.VITE_OMDBAPI_KEY)

// axios.get(import.meta.env.VITE_OMDBAPI_URL+"?t=Terminator&apikey="+import.meta.env.VITE_OMDBAPI_KEY)

// console.log(import.meta.env.VITE_OMDBAPI_URL+"?t=Terminator&apikey="+import.meta.env.VITE_OMDBAPI_KEY)


// * domaci: forma u koju mogu upisati ime nekog filma ***
// * praviti male commite !!!
function App() {

    return (
        <>
            {/* <Navigation /> */}
            {/* <Search /> */}
            {/* <SearchResuts /> */}
            <Movies />
            {/* <Footer /> */}
        </>
    )
}

export default App;
