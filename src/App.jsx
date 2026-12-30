import { Provider } from "react-redux";
import store from "./core/redux/store";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Register from "./pages/Register";
import Store from "./pages/Store";
import ProtectedRoute from "./components/ProtectedRoute"

function App() {
  

  return (
    <Provider store={store}>
      {/* app with sotre and routes*/}
      <BrowserRouter>
        <Navbar />
        {/*main routes */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} /> {/* Envolving profile with protection component*/}
            <Route path="/register" element={<Register />} />
            <Route path="/store" element={<Store />} />
          </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
