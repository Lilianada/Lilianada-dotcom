import React from "react";
import { ThemeProvider } from "./context/ThemeContext";
import Home from "./pages";

const App = () => (
  <ThemeProvider>
    <Home />
  </ThemeProvider>
);

export default App;
