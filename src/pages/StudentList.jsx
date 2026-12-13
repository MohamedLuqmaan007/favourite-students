import { useStudents } from "../context/StudentContext";

function StudentList() {
  const { students, favourites, addFavourite, removeStudent } = useStudents();

  return (
    <div>
      <h2>Student List</h2>

      {students.length === 0 ? (
        <p className="empty">No students in the list</p>
      ) : (
        <div className="grid">
          {students.map((student) => {
            const isFav = favourites.some((s) => s.id === student.id);
            return (
              <div className="card" key={student.id}>
                <h3>{student.name}</h3>
                <p>Roll No: {student.roll}</p>
                <div className="actions">
                  <button
                    className="btn add"
                    onClick={() => addFavourite(student)}
                    disabled={isFav}
                  >
                    {isFav ? "★ Added" : "Add to Favourite"}
                  </button>
                  <button
                    className="btn remove"
                    onClick={() => removeStudent(student.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default StudentList;