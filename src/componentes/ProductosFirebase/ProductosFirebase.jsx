import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config";

function ProductosFirebase() {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    const productosRef = collection(db, "productos");

    getDocs(productosRef).then((respuesta) => {
      console.log("Respuesta cruda:", respuesta);

      const datos = respuesta.docs.map((doc) => {
        return { ...doc.data(), id: doc.id };
      });

      console.log("Productos limpios:", datos);
      setProductos(datos);
    });
  }, []);

  return (
    <div>
      <h2>Productos desde Firebase</h2>
      {productos.map((prod) => (
        <div key={prod.id}>
          <h3>{prod.nombre}</h3>
          <p>Categoría: {prod.categoria}</p>
          <p>Precio: ${prod.precio}</p>
          <p>Stock: {prod.stock}</p>
        </div>
      ))}
    </div>
  );
}

export default ProductosFirebase;