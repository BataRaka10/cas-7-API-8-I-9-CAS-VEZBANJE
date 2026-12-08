
import { Container } from "react-bootstrap";
import MovieCard from "./Snipets/MovieCard";

// * template: samo prikazuje podatke !
// * SearchResuts: drzi sam te rezultate nase pretrage, sam o prikazuje, ne radi nikakvu logiku: isto kao navigacija, footer...

// * vise kartrica *

// * vezba: kada se ukuca lord of the rings u search: da se prikaze sve filmove gospodara prstenova
const SearchResuts = () => {
    // konzologvatio sve filmove
    // console.log(movies)
    // console.log(movies, "SEARCH RESULTS");

    return (
        <>
            <div className="bg-dark">
                <Container className="d-flex flex-wrap"> 
                    
                    {/* <MovieCard />
                    <MovieCard />
                    <MovieCard />
                    <MovieCard />
                    <MovieCard /> */}
                </Container>
                {/* <MovieCard />
                    <MovieCard />
                    <MovieCard />
                    <MovieCard />
                    <MovieCard />
                    <MovieCard /> */}
            </div>

            {/* <div className="bg-dark">

                <Container className="d-flex flex-wrap">
                    
                </Container>
                
            </div> */}

            {/* <div className="bg-dark">
                <Container className="d-flex flex-wrap">
                    { movies.map( movie => {
                        return <MovieCard movie={movie}/>
                    } ) } */}
                    {/* <MovieCard />
                    <MovieCard />
                    <MovieCard />
                    <MovieCard />
                    <MovieCard />
                    <MovieCard /> */}
                {/* </Container>
            </div> */}
        </>
    )
}

export default SearchResuts;

{/* <div className="bg-dark">
    <Container className="d-flex flex-wrap">
        { movies.map( movie => {
            return <MovieCard movie={movie}/>
        })} */}
        {/* <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard /> */}
    {/* </Container> */}
    {/* </div> */}