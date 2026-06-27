import { useState } from "react";

import "./App.css";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import GenreFilter from "./components/GenreFilter";
import AnimeList from "./components/AnimeList";
import Favorites from "./components/Favorites";
import Footer from "./components/Footer";

function App() {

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
      title: "Death Note",
      genre: "Suspenso",
      episodes: 37,
      rating: "4.9",
      image: "https://cdn.myanimelist.net/images/anime/9/9453.jpg"
    },

    {
      title: "Demon Slayer",
      genre: "Acción",
      episodes: 55,
      rating: "4.8",
      image: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg"
    },

    {
      title: "Frieren",
      genre: "Fantasía",
      episodes: 28,
      rating: "4.9",
      image: "https://cdn.myanimelist.net/images/anime/1015/138006.jpg"
    }

  ];

  const [search, setSearch] = useState("");

  const [genre, setGenre] = useState("Todos");

  const [favorites, setFavorites] = useState([]);

  function addFavorite(anime) {

    const exists = favorites.find(
      item => item.title === anime.title
    );

    if (!exists) {

      setFavorites([...favorites, anime]);

    }

  }

  function removeFavorite(index) {

    setFavorites(
      favorites.filter((_, i) => i !== index)
    );

  }

  return (

    <>

      <Header />

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <GenreFilter
        genre={genre}
        setGenre={setGenre}
      />

      <AnimeList
        animes={animes}
        search={search}
        genre={genre}
        addFavorite={addFavorite}
      />

      <Favorites
        favorites={favorites}
        removeFavorite={removeFavorite}
      />

      <Footer />

    </>

  );

}

export default App;