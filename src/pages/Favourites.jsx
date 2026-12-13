import { useStudents } from "../context/StudentContext";

function Favourites() {
  const { favourites, removeFavourite } = useStudents();

  return (
    <div>
      <h2>Favourite Students</h2>
      {favourites.length === 0 ? (
        <p className="empty">No favourite students added yet</p>
      ) : (
        <div className="grid">
          {favourites.map((student) => (
            <div className="card" key={student.id}>
              <h3>{student.name}</h3>
              <p>Roll No: {student.roll}</p>
              <button
                className="btn remove"
                onClick={() => removeFavourite(student.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favourites;