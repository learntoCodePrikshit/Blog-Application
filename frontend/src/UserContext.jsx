import react from "react";

const UserContext = react.createContext();

export default UserContext;

const UserProvider = ({ children }) => {
  const [user, setUser] = react.useState(null);

  const login = (userData) => {
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("token");
  };

    return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};

export { UserProvider };