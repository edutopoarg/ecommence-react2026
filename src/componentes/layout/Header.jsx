import styles from "./Header.module.css";
import logo from "../../assets/logo.png";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

function Header() {
  const { getCartQuantity } = useCart();
  const { user } = useAuth();
  const totalItems = getCartQuantity();

  return (
    <header className={styles.header}>
      <div className={styles.marca}>
        <img src={logo} alt="Soraya de la Huerta" className={styles.logo} />
        <h1>Soraya de la Huerta</h1>
      </div>

      <nav className={styles.nav}>
        <Link to="/">Inicio</Link>
        <Link to="/productos">Productos</Link>
        <Link to="/contacto">Contacto</Link>
        <Link to="/carrito">
          Carrito {totalItems > 0 && <span>{totalItems}</span>}
        </Link>

        {user?.rol === "admin" && <Link to="/admin">Admin</Link>}

        {user ? (
          <Link to="/perfil" className={styles.perfil}>
            Mi perfil
          </Link>
        ) : (
          <Link to="/login" className={styles.perfil}>
            Ingresar
          </Link>
        )}
      </nav>
    </header>
  );
}

export default Header;