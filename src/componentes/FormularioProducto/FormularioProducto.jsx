import styles from "./FormularioProducto.module.css";

function FormularioProducto({
  datosForm,
  manejarCambio,
  manejarEnvio,
  manejarCambioImagen,
  cargando,
  errores,
  productoAEditar,
  onCancelarEdicion,
}) {
  return (
    <form onSubmit={manejarEnvio} className={styles.formulario}>
      <h3>{productoAEditar ? "Editar producto" : "Agregar nuevo producto"}</h3>

      <div className={styles.campo}>
        <label>Nombre del producto</label>
        <input
          type="text"
          placeholder="Ej: Semillas de albahaca"
          name="nombre"
          value={datosForm.nombre}
          onChange={manejarCambio}
        />
        {errores.nombre && <p className={styles.error}>{errores.nombre}</p>}
      </div>

      <div className={styles.campo}>
        <label>Precio</label>
        <input
          type="number"
          placeholder="Ej: 1200"
          name="precio"
          value={datosForm.precio}
          onChange={manejarCambio}
        />
        {errores.precio && <p className={styles.error}>{errores.precio}</p>}
      </div>

      <div className={styles.campo}>
        <label>Stock</label>
        <input
          type="number"
          placeholder="Ej: 15"
          name="stock"
          value={datosForm.stock}
          onChange={manejarCambio}
        />
        {errores.stock && <p className={styles.error}>{errores.stock}</p>}
      </div>

      <div className={styles.campo}>
        <label htmlFor="categoria">Categoría</label>
        <select
          id="categoria"
          name="categoria"
          value={datosForm.categoria}
          onChange={manejarCambio}
        >
          <option value="">Elegir una categoría</option>
          <option value="Semillas">Semillas</option>
          <option value="Macetas">Macetas</option>
          <option value="Sustratos y abonos">Sustratos y abonos</option>
          <option value="Herramientas">Herramientas</option>
        </select>
        {errores.categoria && (
          <p className={styles.error}>{errores.categoria}</p>
        )}
      </div>

      <div className={styles.campo}>
        <label>Imagen</label>
        <input type="file" accept="image/*" onChange={manejarCambioImagen} />
        {errores.imagen && <p className={styles.error}>{errores.imagen}</p>}

        {productoAEditar && (
          <div className={styles.previa}>
            <img src={productoAEditar.imagen} alt="Imagen actual" />
            <p>
              Imagen actual.
              <br />
              Subí una nueva solo si querés reemplazarla.
            </p>
          </div>
        )}
      </div>

      <div className={styles.botones}>
        <button type="submit" className={styles.guardar} disabled={cargando}>
          {cargando
            ? "Guardando..."
            : productoAEditar
              ? "Actualizar"
              : "Guardar producto"}
        </button>

        {productoAEditar && (
          <button
            type="button"
            className={styles.cancelar}
            onClick={onCancelarEdicion}
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

export default FormularioProducto;