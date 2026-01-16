import "./App.css";
import Home from "./Page/Home";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <div className="App">
      <Toaster position="bottom-right" />
      <Home />
    </div>
  );
}

export default App;
