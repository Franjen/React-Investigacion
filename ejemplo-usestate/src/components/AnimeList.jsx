import AnimeCard from "./AnimeCard";

function AnimeList({
    animes,
    search,
    genre,
    addFavorite
}) {

    const filteredAnimes = animes.filter((anime) => {

        const matchesSearch =
            anime.title
                .toLowerCase()
                .includes(search.toLowerCase());

        const matchesGenre =
            genre === "Todos" ||
            anime.genre === genre;

        return matchesSearch && matchesGenre;

    });

    return (

        <section>

            <div className="anime-grid">

                {
                    filteredAnimes.map((anime, index) => (

                        <AnimeCard
                            key={index}
                            anime={anime}
                            addFavorite={addFavorite}
                        />

                    ))
                }

            </div>

        </section>

    );

}

export default AnimeList;