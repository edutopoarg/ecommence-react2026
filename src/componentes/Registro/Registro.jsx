import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import styles from "../Login/Auth.module.css";

function Registro() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(false);

  const { signup } = useAuth();
  const navigate = useNavigate();

  const manejarEnvio = async (evento) => {
    evento.preventDefault();
    setError(null);

    if (password.length < 6) {
      setError("La contraseña tiene que tener al menos 6 caracteres");
      return;
    }

    setCargando(true);

    try {
      await signup(email, password);
      navigate("/");
    } catch (error) {
      console.error("Error en el registro:", error.code, error.message);

      if (error.code === "auth/email-already-in-use") {
        const quiereLoguearse = window.confirm(
          "Este correo ya está registrado. ¿Querés iniciar sesión?",
        );
        if (quiereLoguearse) {
          navigate("/login");
        }
      } else if (error.code === "auth/invalid-email") {
        setError("El correo no tiene un formato válido");
      } else {
        setError("Ocurrió un error al registrar el usuario. Intentá de nuevo.");
      }
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className={styles.caja}>
      <h2>Crear una cuenta</h2>

      {error && <p className={styles.error}>{error}</p>}

      <form onSubmit={manejarEnvio}>
        <div className={styles.campo}>
          <label>Correo electrónico</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tucorreo@gmail.com"
            required
          />
        </div>

        <div className={styles.campo}>
          <label>Contraseña</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Mínimo 6 caracteres"
            required
          />
        </div>

        <button type="submit" className={styles.boton} disabled={cargando}>
          {cargando ? "Creando cuenta..." : "Registrarme"}
        </button>
      </form>

      <p className={styles.pie}>
        ¿Ya tenés cuenta? <Link to="/login">Iniciá sesión</Link>
      </p>
    </div>
  );
}

export default Registro;