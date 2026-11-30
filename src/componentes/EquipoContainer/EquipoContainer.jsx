
import { useState, useEffect } from "react";
import TarjetaContacto from "../TarjetaContacto/TarjetaContacto";
import styles from "./EquipoContainer.module.css";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config";
function EquipoContainer() {
  const [equipo, setEquipo] = useState([]);

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

   useEffect(() => {
  const equipoRef = collection(db, "equipo");

  getDocs(equipoRef)
    .then((respuesta) => {
      const datos = respuesta.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
      setEquipo(datos);
    })
    .catch((error) => setError(error.message))
    .finally(() => setCargando(false));
}, []);
  if (cargando) {
    return <p>Cargando equipo, por favor espere...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div className={styles.seccion} >
      <h4>Nuestro equipo</h4>
      <div className={styles.equipo}>
        {equipo.map((persona) => (
          <TarjetaContacto
            key={persona.id}
            nombre={persona.nombre}
            puesto={persona.puesto}
            email={persona.email}
            foto={persona.foto}
          />
        ))}
      </div>
    </div>
  );
}

export default EquipoContainer;
