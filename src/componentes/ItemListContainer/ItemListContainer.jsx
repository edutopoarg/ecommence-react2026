import ItemList from "../ItemList/ItemList";
import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config";

function ItemListContainer({ mensaje, limite }) {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

 useEffect(() => {
  const productosRef = collection(db, "productos");

  getDocs(productosRef)
    .then((respuesta) => {
      const datos = respuesta.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
      setProductos(datos);
    })
    .catch((error) => setError(error.message))
    .finally(() => setCargando(false));
}, []);
  if (cargando) {
    return <p>Cargando productos, por favor espere...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }
const visibles = limite ? productos.slice(0, limite) : productos;
  return (
    <div>
      <h2>{mensaje}</h2>
      <ItemList productos={visibles} />
    </div>
  );
}

export default ItemListContainer;
