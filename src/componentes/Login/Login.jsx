import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import styles from "./Auth.module.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const manejarEnvio = async (evento) => {
    evento.preventDefault();
    setError(null);
    setCargando(true);

    try {
      await login(email, password);
      navigate("/");
    } catch (error) {
      console.error("Error en el login:", error.code, error.message);
      setError("Correo o contraseña incorrectos");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className={styles.caja}>
      <h2>Iniciar sesión</h2>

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
          {cargando ? "Ingresando..." : "Ingresar"}
        </button>
      </form>

      <p className={styles.pie}>
        ¿No tenés cuenta? <Link to="/registro">Registrate acá</Link>
      </p>
    </div>
  );
}

export default Login;