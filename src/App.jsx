import "./App.css";
import { Routes, Route } from "react-router-dom";

import Layout from "./componentes/layout/Layout";
import Inicio from "./componentes/Inicio/Inicio";
import ItemListContainer from "./componentes/ItemListContainer/ItemListContainer";
import ProductoDetalle from "./componentes/ProductoDetalle/ProductoDetalle";
import Cart from "./componentes/Cart/Cart";
import Contacto from "./componentes/Contacto/Contacto";
import Gestion from "./componentes/Gestion/Gestion";
import Login from "./componentes/Login/Login";
import Registro from "./componentes/Registro/Registro";
import Perfil from "./componentes/Perfil/Perfil";
import ProtectedRoute from "./componentes/ProtectedRoute/ProtectedRoute";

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
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/carrito" element={<Cart />} />

        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />

        <Route
          path="/perfil"
          element={
            <ProtectedRoute>
              <Perfil />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute rolesPermitidos={["admin"]}>
              <Gestion />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<h2>Página en construcción</h2>} />
      </Route>
    </Routes>
  );
}

export default App;