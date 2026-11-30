import "./App.css";
import Layout from "./componentes/layout/Layout";
import { Routes, Route } from "react-router-dom";

import ItemListContainer from "./componentes/ItemListContainer/ItemListContainer";
import Gestion from "./componentes/Gestion/Gestion";
import ProductoDetalle from "./componentes/ProductoDetalle/ProductoDetalle";

import Cart from "./componentes/Cart/Cart";
import Inicio from "./componentes/Inicio/Inicio";
import Contacto from "./componentes/Contacto/Contacto";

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
        <Route path="/admin" element={<Gestion />} />
        <Route path="/carrito" element={<Cart />} />

        <Route path="/contacto" element={<Contacto />} />
        
        <Route path="*" element={<h2>Página en construcción</h2>} />
      </Route>
    </Routes>
  );
}

export default App;
