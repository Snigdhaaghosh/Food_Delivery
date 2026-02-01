import { useState } from "react";
import Home from "./components/home.jsx";

function App() {
  const [isLoggedIn, setisLoggedIn] = useState(false);

  return (
    <>
      <Home/>
    </>
  );
}

export default App;
