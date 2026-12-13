import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStudents } from "../context/StudentContext";

function AddStudent() {
  const { addStudent } = useStudents();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = addStudent(name, roll);
    if (result) {
      setError(result);
    } else {
      navigate("/"); // go to the Student List after adding
    }
  };

  return (
    <div>
      <h2>Add Student</h2>
      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Roll number"
          value={roll}
          onChange={(e) => setRoll(e.target.value)}
        />
        <button type="submit" className="btn submit">
          Add Student
        </button>
      </form>
      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default AddStudent;