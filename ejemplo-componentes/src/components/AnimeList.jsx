import AnimeCard from "./AnimeCard";

function AnimeList() {

    const animes = [

        {

            title: "Naruto",

            genre: "Acción",

            episodes: 720,

            rating: "5.0",

            image: "https://cdn.myanimelist.net/images/anime/13/17405.jpg"

        },

        {

            title: "One Piece",

            genre: "Aventura",

            episodes: 1100,

            rating: "5.0",

            image: "https://cdn.myanimelist.net/images/anime/6/73245.jpg"

        },

        {

            title: "Attack on Titan",

            genre: "Acción",

            episodes: 89,

            rating: "4.9",

            image: "https://cdn.myanimelist.net/images/anime/10/47347.jpg"

        },

        {

            title: "Death Note",

            genre: "Suspenso",

            episodes: 37,

            rating: "4.9",

            image: "https://cdn.myanimelist.net/images/anime/9/9453.jpg"

        }

    ];

    return (

        <section>

            <h2>

                Catálogo

            </h2>

            <div className="anime-grid">

                {

                    animes.map(

                        (anime, index) => (

                            <AnimeCard

                                key={index}

                                anime={anime}

                            />

                        )

                    )

                }

            </div>

        </section>

    );

}

export default AnimeList;