import { useState, useEffect, useContext, createContext } from "react";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase/config";

export const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe ser usado dentro de un AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (usuarioFirebase) => {
      if (usuarioFirebase) {
        try {
          const userDocRef = doc(db, "usuarios", usuarioFirebase.uid);
          const userDocSnap = await getDoc(userDocRef);

          const rol =
            userDocSnap.exists() && userDocSnap.data().rol === "admin"
              ? "admin"
              : "user";

          setUser({
            uid: usuarioFirebase.uid,
            email: usuarioFirebase.email,
            rol,
          });
        } catch (error) {
          console.error("Error al obtener el rol del usuario:", error);
          setUser({
            uid: usuarioFirebase.uid,
            email: usuarioFirebase.email,
            rol: "user",
          });
        }
      } else {
        setUser(null);
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  const signup = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const logout = () => {
    return signOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};