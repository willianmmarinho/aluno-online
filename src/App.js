import './App.css';
import { Routes, Route } from "react-router-dom";
import Login from './components/Login/Login';
import Gerenciar from "./components/Gerenciar/Gerenciar";
import Presencas from "./components/Presencas/Presencas";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/gerenciar" element={<PrivateRoute><Gerenciar /></PrivateRoute>} />
        <Route path="/presencas" element={<PrivateRoute><Presencas /></PrivateRoute>} />
      </Routes>
    </div>
  );
}

export default App;
