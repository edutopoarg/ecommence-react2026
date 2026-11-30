import "./App.css";
import Layout from "./componentes/layout/Layout";
import { Routes, Route } from "react-router-dom";

import ItemListContainer from "./componentes/ItemListContainer/ItemListContainer";
import FormularioContainer from "./componentes/FormularioContainer/FormularioContainer";
import ProductoDetalle from "./componentes/ProductoDetalle/ProductoDetalle";

import Cart from "./componentes/Cart/Cart";
import Inicio from "./componentes/Inicio/Inicio";
import Contacto from "./componentes/Contacto/Contacto";
import ProductosFirebase from "./componentes/ProductosFirebase/ProductosFirebase";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Inicio />} />
        <Route
          path="/productos"
          element={<ItemListContainer mensaje="Nuestros productos" />}
        />
        <Route path="/producto/:id" element={<ProductoDetalle />} />
        <Route path="/admin" element={<FormularioContainer />} />
        <Route path="/carrito" element={<Cart />} />

        <Route path="/contacto" element={<Contacto />} />
        <Route path="/firebase" element={<ProductosFirebase />} />
        <Route path="*" element={<h2>Página en construcción</h2>} />
      </Route>
    </Routes>
  );
}

export default App;
