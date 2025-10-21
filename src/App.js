import './App.css';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from "./components/navbar";
import Home from "./pages/home";
import Animals from "./pages/animals";
import Emergency from "./pages/emergency";
import AddAnimal from "./pages/addAnimal";
import CategoryPage from "./pages/categoryPage";
import AnimalDetails from "./pages/animalDetail";



function App() {
  return (
    <Router>
      <Navbar />
      <div className="p-6">
        <Routes>
          <Route path="/" element={<Navigate to="/home" />} />
          <Route path="/home" element={<Home />} />
          <Route path="/animals" element={<Animals />} />
          <Route path="/emergencies" element={<Emergency />} />
          <Route path="/animals/add" element={<AddAnimal />} />
          <Route path="/animals/:categoryId" element={<CategoryPage />} />
          <Route path="/animal/:animalId" element={<AnimalDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
