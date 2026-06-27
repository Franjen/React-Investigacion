function AnimeCard({ anime, addFavorite }) {
    return (
        <div className="anime-card">

            <img
                src={anime.image}
                alt={anime.title}
            />

            <h3>{anime.title}</h3>

            <p>
                <strong>Género:</strong> {anime.genre}
            </p>

            <p>
                <strong>Episodios:</strong> {anime.episodes}
            </p>

            <p>
                ⭐ {anime.rating}
            </p>

            <button onClick={() => addFavorite(anime)}>
                ❤️ Agregar a Favoritos
            </button>

        </div>
    );
}

export default AnimeCard;