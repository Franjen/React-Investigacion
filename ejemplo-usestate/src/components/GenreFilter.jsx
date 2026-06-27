function GenreFilter({ genre, setGenre }) {
    return (
        <select
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
        >
            <option value="Todos">Todos</option>
            <option value="Acción">Acción</option>
            <option value="Aventura">Aventura</option>
            <option value="Suspenso">Suspenso</option>
            <option value="Fantasía">Fantasía</option>
        </select>
    );
}

export default GenreFilter;