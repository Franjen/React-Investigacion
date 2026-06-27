function Favorites({ favorites, removeFavorite }) {

    return (

        <section className="favorites">

            <h2>
                ❤️ Mis Favoritos ({favorites.length})
            </h2>

            {
                favorites.length === 0
                    ? <p>No hay favoritos todavía.</p>
                    : favorites.map((anime, index) => (

                        <div className="favorite-item" key={index}>

                            <span>

                                {anime.title}

                            </span>

                            <button
                                onClick={() => removeFavorite(index)}
                            >
                                ❌
                            </button>

                        </div>

                    ))
            }

        </section>

    );

}

export default Favorites;