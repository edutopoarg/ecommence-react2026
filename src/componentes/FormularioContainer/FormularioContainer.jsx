import { useState, useEffect } from "react";
import FormularioProducto from "../FormularioProducto/FormularioProducto";
import { collection, addDoc, doc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase/config";

function FormularioContainer({
  productoAEditar,
  onProductoAgregado,
  onProductoActualizado,
  onCancelarEdicion,
}) {
  const [datosForm, setDatosForm] = useState({
    nombre: "",
    precio: "",
    stock: "",
    categoria: "",
  });

  const [imagenFile, setImagenFile] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [errores, setErrores] = useState({});

  const manejarCambioImagen = (evento) => {
    setImagenFile(evento.target.files[0]);
  };

  useEffect(() => {
    if (productoAEditar) {
      setDatosForm({
        nombre: productoAEditar.nombre,
        precio: productoAEditar.precio,
        stock: productoAEditar.stock,
        categoria: productoAEditar.categoria,
      });
    } else {
      setDatosForm({
        nombre: "",
        precio: "",
        stock: "",
        categoria: "",
      });
    }
    setErrores({});
  }, [productoAEditar]);

  const manejarCambio = (evento) => {
    const { name, value } = evento.target;
    setDatosForm({
      ...datosForm,
      [name]: value,
    });
  };

  const validar = () => {
    const nuevosErrores = {};

    if (datosForm.nombre.trim() === "") {
      nuevosErrores.nombre = "El nombre no puede estar vacío";
    }

    if (datosForm.categoria === "") {
      nuevosErrores.categoria = "Elegí una categoría";
    }

    if (datosForm.precio === "" || Number(datosForm.precio) <= 0) {
      nuevosErrores.precio = "El precio tiene que ser mayor a cero";
    }

    if (datosForm.stock === "" || Number(datosForm.stock) < 0) {
      nuevosErrores.stock = "El stock no puede ser negativo";
    }

    if (!imagenFile && !productoAEditar) {
      nuevosErrores.imagen = "Elegí una imagen para el producto";
    }

    return nuevosErrores;
  };

  const manejarEnvio = async (evento) => {
    evento.preventDefault();

    const nuevosErrores = validar();
    setErrores(nuevosErrores);

    if (Object.keys(nuevosErrores).length > 0) {
      return;
    }

    setCargando(true);

    let urlImagen = productoAEditar ? productoAEditar.imagen : null;

    try {
      if (imagenFile) {
        console.log("Subiendo imagen a Imgbb...");

        const apiKey = import.meta.env.VITE_IMGBB_KEY;
        const formData = new FormData();
        formData.append("image", imagenFile);

        const respuestaImgbb = await fetch(
          `https://api.imgbb.com/1/upload?key=${apiKey}`,
          {
            method: "POST",
            body: formData,
          },
        );

        const datosImgbb = await respuestaImgbb.json();

        if (datosImgbb.success) {
          urlImagen = datosImgbb.data.url;
        } else {
          throw new Error("La subida de la imagen falló.");
        }
      }

      const productoFinal = {
        ...datosForm,
        precio: Number(datosForm.precio),
        stock: Number(datosForm.stock),
        imagen: urlImagen,
      };

      if (productoAEditar) {
        const productoRef = doc(db, "productos", productoAEditar.id);
        await updateDoc(productoRef, productoFinal);

        onProductoActualizado({
          ...productoFinal,
          id: productoAEditar.id,
        });

        alert("Producto actualizado correctamente");
      } else {
        const productosRef = collection(db, "productos");
        const docRef = await addDoc(productosRef, productoFinal);

        onProductoAgregado({
          ...productoFinal,
          id: docRef.id,
        });

        alert("Producto agregado correctamente");
        setDatosForm({
          nombre: "",
          precio: "",
          stock: "",
          categoria: "",
        });
      }

      setImagenFile(null);
      setErrores({});
    } catch (error) {
      console.error("Error en el proceso de envío:", error);
      alert("Hubo un error al guardar el producto. Intentá de nuevo.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <FormularioProducto
      datosForm={datosForm}
      manejarCambio={manejarCambio}
      manejarEnvio={manejarEnvio}
      manejarCambioImagen={manejarCambioImagen}
      cargando={cargando}
      errores={errores}
      productoAEditar={productoAEditar}
      onCancelarEdicion={onCancelarEdicion}
    />
  );
}

export default FormularioContainer;