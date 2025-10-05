import { useState } from "react";

type Movie = {
    Title: string,
    Year: string,
    Rated: string,
    Released: string,
    Runtime: string,
    Director: string,
    Actors: string,
    Genre: string,
    Plot: string,
    imdbRating: string
}

function isValidMovie(data: unknown): data is Movie{
    const requiredFields = ['Title', 'Year', 'Rated', 'Released', 'Runtime', 'Director', 'Actors', 'Genre', 'Plot', 'imdbRating'];
    if (typeof data !== "object" || data === null){
        return false;
    }

    return requiredFields.every(field => 
        field in data && typeof (data as Record<string, unknown>)[field] === "string"
    );
}

function App(){

    const [title, setTitle] = useState("");
    const [isLoading, setIsLoading] = useState(false)
    const [isFound, setIsFound] = useState(true)
    const [search, setSearch] = useState<Movie | undefined>()
    const [error, setError] = useState<string | null>(null)
    const API_KEY = "put your api key here" // if you are using an api key not from omdbapi, change the fetch as well please


    async function fetchData(){
        try{
            if (!title.trim()) return;
            setError(null)
            setIsFound(true)
            setIsLoading(true);
            const response = await fetch(`https://www.omdbapi.com/?t=${title}&apikey=${API_KEY}`)
            if(!response.ok){
                throw new Error(`The fetched data has a problem! status: ${response.status}`)
            }

            const data = await response.json();

            if(data.Response === "False"){
                setIsFound(false);
                setSearch(undefined);
                return;
            }

            if (!isValidMovie(data)) {
                console.error('Invalid data shape received from API');
                setIsFound(false);
                setSearch(undefined);
                return;
            }

            setSearch(data)
            setIsFound(true)
            setTitle("")
        }
        catch(error){
            setError(`Something went wrong: ${error instanceof Error ? error.message : String(error)}`)
        }
        finally{
            setIsLoading(false);
        }
    }

    function handleChange(e: React.ChangeEvent<HTMLInputElement>){
        setTitle(e.target.value)
    }

    return(
        <>
            <div className="search-movie-container">
                <input type="text" placeholder="Enter movie title..." value={title} id="title" onChange={handleChange}/>
                <button onClick={fetchData}> Search movie </button>
            </div>
            {isLoading && (
                <h1 className="loading-text">Loading...</h1>
            )}
            {error && (
                <h1 className="loading-text">{error}</h1>
            )}
            {!isFound && (
                <h1 className="loading-text">The movie was not found or the movie's data was incomplete</h1>
            )}
            {search && (
                <div className="full-app-container">
                    <div className="movie-card">
                    <h2>{search.Title}</h2>
                    <p>- Release date:  {search.Released}</p>
                    <p>- Rating:  {search.Rated}</p>
                    <p>- Runtime:  {search.Runtime}</p>
                    <details className="details-card">
                        <p>- Director: {search.Director}</p>
                        <p>- Actors: {search.Actors}</p>
                        <p>- Genre: {search.Genre}</p>
                        <p>- Plot: {search.Plot}</p>
                        <p>- IMDb Rating: {search.imdbRating}</p> 
                    </details>
                    </div>
                </div>  
            )}
        </>
    )
}

export default App