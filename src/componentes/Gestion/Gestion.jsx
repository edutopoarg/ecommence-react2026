import { useState, useEffect } from "react";
import { collection, getDocs, doc, deleteDoc } from "firebase/firestore";
import { db } from "../../firebase/config";
import FormularioContainer from "../FormularioContainer/FormularioContainer";
import styles from "./Gestion.module.css";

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
    const confirmado = window.confirm(
      "¿Seguro que querés eliminar este producto?",
    );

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
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const actualizarProductoEnLista = (productoActualizado) => {
    setProductos((prev) =>
      prev.map((p) =>
        p.id === productoActualizado.id ? productoActualizado : p,
      ),
    );
    setProductoAEditar(null);
  };

  const cancelarEdicion = () => {
    setProductoAEditar(null);
  };

  return (
    <div className={styles.panel}>
      <h2 className={styles.titulo}>Gestión de productos</h2>

      <div className={styles.columnas}>
        <div>
          <FormularioContainer
            productoAEditar={productoAEditar}
            onProductoAgregado={agregarProductoALista}
            onProductoActualizado={actualizarProductoEnLista}
            onCancelarEdicion={cancelarEdicion}
          />
        </div>

        <div>
          <div className={styles.encabezadoLista}>
            <h3>Productos cargados</h3>
            <span className={styles.contador}>{productos.length}</span>
          </div>

          {productos.length === 0 ? (
            <p className={styles.vacio}>Todavía no hay productos cargados.</p>
          ) : (
            <ul className={styles.lista}>
              {productos.map((producto) => (
                <li
                  key={producto.id}
                  className={`${styles.item} ${
                    productoAEditar?.id === producto.id ? styles.editando : ""
                  }`}
                >
                  <img
                    src={producto.imagen}
                    alt={producto.nombre}
                    className={styles.miniatura}
                  />

                  <div className={styles.datos}>
                    <p className={styles.nombre}>{producto.nombre}</p>
                    <p className={styles.meta}>
                      {producto.categoria} · stock {producto.stock}
                    </p>
                  </div>

                  <span className={styles.precio}>${producto.precio}</span>

                  <div className={styles.acciones}>
                    <button
                      className={styles.editar}
                      onClick={() => editarProducto(producto)}
                    >
                      Editar
                    </button>
                    <button
                      className={styles.eliminar}
                      onClick={() => eliminarProducto(producto.id)}
                    >
                      Eliminar
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default Gestion;