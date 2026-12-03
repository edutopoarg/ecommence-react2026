import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import styles from "../Login/Auth.module.css";

function Perfil() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const cerrarSesion = async () => {
    await logout();
    navigate("/");
  };

  return (
    <div className={styles.caja}>
      <h2>Mi perfil</h2>

      <p>¡Hola de nuevo, {user.email}!</p>
      <p>
        <span className={styles.rol}>Rol: {user.rol}</span>
      </p>

      {user.rol === "admin" && (
        <p>
          <Link to="/admin" className={styles.enlace}>
            Ir al panel de gestión →
          </Link>
        </p>
      )}

      <button onClick={cerrarSesion} className={styles.boton}>
        Cerrar sesión
      </button>
    </div>
  );
}

export default Perfil;