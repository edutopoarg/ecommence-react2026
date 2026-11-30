function FormularioProducto({
  datosForm,
  manejarCambio,
  manejarEnvio,
  manejarCambioImagen,
  cargando
}) {
  return (
    <form onSubmit={manejarEnvio}>
      <h3>Agregar nuevo producto</h3>

      <div>
        <label>Nombre del producto:</label>
        <input
          type="text"
          placeholder="Ej: Semillas de albahaca"
          name="nombre"
          value={datosForm.nombre}
          onChange={manejarCambio}
        />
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
</div>

      <div>
        <label>Imagen:</label>
        <input type="file" accept="image/*" onChange={manejarCambioImagen} />
      </div>

      <button type="submit" disabled={cargando}>
  {cargando ? "Subiendo..." : "Guardar producto"}
</button>
    </form>
  );
}

export default FormularioProducto;
