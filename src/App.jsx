import { Routes, Route, Link } from "react-router-dom";
import StudentList from "./pages/StudentList";
import Favourites from "./pages/Favourites";
import AddStudent from "./pages/AddStudent";
import { useStudents } from "./context/StudentContext";

function App() {
  const { favourites } = useStudents();

  return (
    <div className="container">
      <nav className="navbar">
        <h1>Student Hub</h1>
        <div className="links">
          <Link to="/">Students</Link>
          <Link to="/add">Add Student</Link>
          <Link to="/favourites">Favourites ({favourites.length})</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<StudentList />} />
        <Route path="/add" element={<AddStudent />} />
        <Route path="/favourites" element={<Favourites />} />
      </Routes>
    </div>
  );
}

export default App;