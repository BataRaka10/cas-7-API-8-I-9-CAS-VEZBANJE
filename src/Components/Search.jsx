import { useState } from "react";
import { Button, Container, Form } from "react-bootstrap";
import axios from "axios";
import SearchResuts from "../Templates/SearchResults";

// * formBasicTerm -> trm koji trazimo ***
// * u popstmenu da vezbam s- search ***

// * * domaci: napisati jednu metodu, kada se klikne na search da nam ispise sta mi trazimo 1. korak *
const Search = () => {

    const [movies, setMovies] = useState([]);
    // const [movies, setMovies] = useState([]);

    const [searchTerm, setSearchTerm] = useState();
    // const [searchTerm, setSearchTerm] = useState();

    // * metoda: setMovies: ona nam setuje nas state, kada se taj state setuje: on ce refresovati SearchResults(seearch rezultate), kada god vi dobijete nove podatke: on bukvalno rifresuje sve stvari KOJE KORISTI TAJ STATE !* / Ako smo setovali movije(movies) on ce ce sve stvari koji koriosti movies da refresuje ukljucujuci: SearchResults: Preci ce preko svih rezultata i za svaki taj rezutat vraca jedan MovieCard !!! ** 

    // ** JEDAN MOVIE CARD NAM JE PRIKAZ TO ODREDJEMNOG FILMA **  ./ IMAMO SEARCH (PRETRAGA) **

    // **  SEARCHRESULTS: TO SU SVI NASI ZAJEDNICKI REZULATI **

    // ** MOVICARD NA KRAJU: da li nam je optrenan SearchResults (da) reusable komponenta (MOVICARD JEDAN REZULTAT)

    const searchMovies = () => {
        console.log(searchTerm)

        // ** setSearchTerm umesto movieName i s = vise rezultata kao pretraga(sve filmove) , a t = samo naslov jednog filma **

        axios.get(`${import.meta.env.VITE_OMDBAPI_URL}?s=${searchTerm}&apikey=${import.meta.env.VITE_OMDBAPI_KEY}`)
            // * zastio ne isopisuje poruku:   **
            // * kada mi dobijemo api response, kada dobijam odgovore mi ga ne stavljam u SET, vec samo cobnsollogujrmo, problem nismo ga setovali u steatu !**
            // .then(response => console.log(response))
            // .then(response => console.log(response))
            // .then(response => console.log(response.data))
            .then(response => setMovies(response.data.Search))
            // .then(response => console.log(response))
            // .then(response => console.log(response.data.Search))
            // .then(response => console.log(response))
            // .then(response => console.log(response))
            
            // * uspesno dobijamo rezultate
    }

    // * formBasicTerm = trm koji trazimo i da nadjem resenje za dugme da pocinje na startu * !
    return (
        <>
            <Form className="bg-dark text-white mt-2">

                <Container className="p-5">
                    <Form.Group className="mb-3" controlId="formBasicTerm">
                    <Form.Label>Movie title</Form.Label>
                    <Form.Control onInput={ (e) => setSearchTerm(e.currentTarget.value)} type="email" placeholder="Enter movie title" />
                </Form.Group>

                    {/* problem je u kada se klikne na dugmet: ne ispisuje nasu poruku ! *** */}
                    <Button variant="primary" type="button" onClick={searchMovies} >
                        Search:
                    </Button>
                
                </Container>

            </Form>
            {/* <SearchResuts movies={movies} /> */}
            {/* -> *** kako do SearchResults: PREKO SEARCH KOMPONENTE ! *** prosledjivanje filmova(movies)(prop) */}
            <SearchResuts movies={movies} />
        </>
    )
}

export default Search;
// * prosledjivanje : <SearchResuts movies={movies}/>

{/* <Form className="bg-dark text-white">

<Container className="p-5">
    <Form.Group className="mb-1" controlId="formBasicTerm">
        <Form.Label>Movie title</Form.Label>
        <Form.Control onInput={ (e) => setSearchTerm(e.currentTarget.value)} type="email" placeholder="Enter email" />
    </Form.Group>

    <Button variant="primary" type="button" onClick={searchMovies}>
        Search
    </Button>
</Container>

<SearchResuts movies={movies} />

</Form> */}