import { useState } from "react";
import Login from "./components/login.jsx";
import Logout from "./components/logout.jsx";

function App() {
  const [isLoggedIn, setisLoggedIn] = useState(false);

  return (
    <>
      {isLoggedIn ? (
        <Logout onLogout={() => setisLoggedIn(false)} />
      ) : (
        <Login onLogin={() => setisLoggedIn(true)} />
      )}
    </>
  );
}

export default App;
