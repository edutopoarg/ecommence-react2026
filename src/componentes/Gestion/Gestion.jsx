// src/componentes/Gestion/Gestion.jsx
import { useState, useEffect } from "react";
import { collection, getDocs, doc, deleteDoc } from "firebase/firestore";
import { db } from "../../firebase/config";
import FormularioContainer from "../FormularioContainer/FormularioContainer";

function Gestion() {
  const [productos, setProductos] = useState([]);
  const [productoAEditar, setProductoAEditar] = useState(null);

  useEffect(() => {
    const productosRef = collection(db, "productos");

    getDocs(productosRef)
      .then((respuesta) => {
        const datos = respuesta.docs.map((documento) => ({
          ...documento.data(),
          id: documento.id,
        }));
        setProductos(datos);
      })
      .catch((error) => console.error("Error al obtener productos:", error));
  }, []);

  const eliminarProducto = async (id) => {
    const confirmado = window.confirm("¿Seguro que querés eliminar este producto?");

    if (confirmado) {
      try {
        const productoRef = doc(db, "productos", id);
        await deleteDoc(productoRef);
        setProductos(productos.filter((producto) => producto.id !== id));
      } catch (error) {
        console.error("Error al eliminar el producto:", error);
      }
    }
  };

  const agregarProductoALista = (nuevoProducto) => {
    setProductos((prevProductos) => [...prevProductos, nuevoProducto]);
  };

  const editarProducto = (producto) => {
    setProductoAEditar(producto);
  };

  // a) Reemplaza el producto editado en la lista y sale del modo edición
  const actualizarProductoEnLista = (productoActualizado) => {
    setProductos((prev) =>
      prev.map((p) => (p.id === productoActualizado.id ? productoActualizado : p))
    );
    setProductoAEditar(null);
  };

  // b) Sale del modo edición sin guardar cambios
  const cancelarEdicion = () => {
    setProductoAEditar(null);
  };

  return (
    <div>
      <h2>Gestión de productos</h2>

      {/* c) Un dato que baja y tres funciones que suben */}
      <FormularioContainer
        productoAEditar={productoAEditar}
        onProductoAgregado={agregarProductoALista}
        onProductoActualizado={actualizarProductoEnLista}
        onCancelarEdicion={cancelarEdicion}
      />

      <h3>Lista de productos:</h3>
      <ul>
        {productos.map((producto) => (
          <li key={producto.id}>
            {producto.nombre} - ${producto.precio}{" "}
            <button onClick={() => editarProducto(producto)}>
              Editar
            </button>{" "}
            <button onClick={() => eliminarProducto(producto.id)}>
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Gestion;