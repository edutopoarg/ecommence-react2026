import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Header.module.css";
import logo from "../../assets/logo.png";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

function Header() {
  const { getCartQuantity } = useCart();
  const { user } = useAuth();
  const [menuAbierto, setMenuAbierto] = useState(false);

  const totalItems = getCartQuantity();
  const cerrarMenu = () => setMenuAbierto(false);

  return (
    <header className={styles.header}>
      <div className={styles.contenedor}>
        <div className={styles.barra}>
          <Link to="/" className={styles.marca} onClick={cerrarMenu}>
            <img src={logo} alt="" className={styles.logo} />
            <h1>Soraya de la Huerta</h1>
          </Link>

          <button
            className={`${styles.hamburguesa} ${
              menuAbierto ? styles.activa : ""
            }`}
            onClick={() => setMenuAbierto(!menuAbierto)}
            aria-label="Abrir menú de navegación"
            aria-expanded={menuAbierto}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        <nav
          className={`${styles.nav} ${menuAbierto ? styles.abierto : ""}`}
        >
          <Link to="/" onClick={cerrarMenu}>
            Inicio
          </Link>
          <Link to="/productos" onClick={cerrarMenu}>
            Productos
          </Link>
          <Link to="/contacto" onClick={cerrarMenu}>
            Contacto
          </Link>
          <Link to="/carrito" onClick={cerrarMenu}>
            Carrito
            {totalItems > 0 && (
              <span className={styles.contador}>{totalItems}</span>
            )}
          </Link>

          {user?.rol === "admin" && (
            <Link to="/admin" onClick={cerrarMenu}>
              Admin
            </Link>
          )}

          {user ? (
            <Link to="/perfil" className={styles.perfil} onClick={cerrarMenu}>
              Mi perfil
            </Link>
          ) : (
            <Link to="/login" className={styles.perfil} onClick={cerrarMenu}>
              Ingresar
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;