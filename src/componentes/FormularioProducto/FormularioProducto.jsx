const estiloError = { color: "#c0392b", fontSize: "0.85em", margin: "2px 0 0 0" };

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
    <form onSubmit={manejarEnvio}>
      <h3>{productoAEditar ? "Editar producto" : "Agregar nuevo producto"}</h3>

      <div>
        <label>Nombre del producto:</label>
        <input
          type="text"
          placeholder="Ej: Semillas de albahaca"
          name="nombre"
          value={datosForm.nombre}
          onChange={manejarCambio}
        />
        {errores.nombre && <p style={estiloError}>{errores.nombre}</p>}
      </div>

      <div>
        <label>Precio:</label>
        <input
          type="number"
          placeholder="Ej: 1200"
          name="precio"
          value={datosForm.precio}
          onChange={manejarCambio}
        />
        {errores.precio && <p style={estiloError}>{errores.precio}</p>}
      </div>

      <div>
        <label>Stock:</label>
        <input
          type="number"
          placeholder="Ej: 15"
          name="stock"
          value={datosForm.stock}
          onChange={manejarCambio}
        />
        {errores.stock && <p style={estiloError}>{errores.stock}</p>}
      </div>

      <div>
        <label htmlFor="categoria">Categoría:</label>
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
        {errores.categoria && <p style={estiloError}>{errores.categoria}</p>}
      </div>

      <div>
        <label>Imagen:</label>
        <input type="file" accept="image/*" onChange={manejarCambioImagen} />
        {errores.imagen && <p style={estiloError}>{errores.imagen}</p>}
      </div>

      <button type="submit" disabled={cargando}>
        {cargando ? "Subiendo..." : "Guardar producto"}
      </button>
    </form>
  );
}

export default FormularioProducto;