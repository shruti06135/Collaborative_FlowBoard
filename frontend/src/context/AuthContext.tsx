import {
  useEffect,
  useState,
  ReactNode,
} from "react";
import { socket } from "../services/socket";
import { AuthContext, User } from "./authContextValue";

export const AuthProvider = ({
  children,
}: {
  children: ReactNode;
}) => {

  const [user, setUser] = useState<User | null>(() => {
  const storedUser = localStorage.getItem("user") || sessionStorage.getItem("user");

  if (!storedUser || storedUser === "undefined") {
    return null;
  }

  try {
    return JSON.parse(storedUser);
  } catch {
    localStorage.removeItem("user");
    sessionStorage.removeItem("user");
    return null;
  }
});

  const [token, setToken] =
    useState<string | null>(
      localStorage.getItem("token") || sessionStorage.getItem("token")
    );

  useEffect(() => {
    if (token) {
      socket.auth = { token };
      if (!socket.connected) {
        socket.connect();
      }
    } else {
      socket.disconnect();
    }
  }, [token]);

  const loginUser = (token: string, user: User, rememberMe: boolean) => {
  if (!token || !user) return;

  const storage = rememberMe ? localStorage : sessionStorage;
  const otherStorage = rememberMe ? sessionStorage : localStorage;
  otherStorage.removeItem("token");
  otherStorage.removeItem("user");
  storage.setItem("token", token);
  storage.setItem("user", JSON.stringify(user));

  setToken(token);
  setUser(user);
};

  const logout = () => {

    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "user"
    );
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");

    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loginUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

