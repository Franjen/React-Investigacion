function AnimeCard({ anime }) {

    return (

        <div className="anime-card">

            <img
                src={anime.image}
                alt={anime.title}
            />

            <h3>{anime.title}</h3>

            <p>

                Género:

                {anime.genre}

            </p>

            <p>

                Episodios:

                {anime.episodes}

            </p>

            <p>

                ⭐ {anime.rating}

            </p>

            <button>

                Ver detalles

            </button>

        </div>

    );

}

export default AnimeCard;