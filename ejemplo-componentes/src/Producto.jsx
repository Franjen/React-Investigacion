function Producto({ nombre, precio }) {
    return (
        <div
            style={{
                border: "1px solid gray",
                padding: "15px",
                margin: "10px",
                width: "220px",
                borderRadius: "8px",
            }}
        >
            <h2>{nombre}</h2>
            <p>Precio: ${precio}</p>
        </div>
    );
}

export default Producto;