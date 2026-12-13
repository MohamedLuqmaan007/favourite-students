import { createContext, useContext, useState } from "react";

const StudentContext = createContext();

const initialStudents = [
  { id: 101, name: "Mohamed Luqmaan", roll: "FSWD33007" },
  { id: 102, name: "Krithiga", roll: "FSWD33001" },
  { id: 103, name: "vijay ", roll: "FSWD33006" },
];

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(initialStudents);
  const [favourites, setFavourites] = useState([]);

  // Returns an error message string, or "" if the student was added
  const addStudent = (name, roll) => {
    const cleanName = name.trim();
    const cleanRoll = roll.trim();

    if (!cleanName || !cleanRoll) {
      return "Please enter both name and roll number";
    }

    const exists = students.some(
      (s) => s.roll.toLowerCase() === cleanRoll.toLowerCase()
    );
    if (exists) {
      return "A student with this roll number already exists";
    }

    setStudents((prev) => [
      ...prev,
      { id: Date.now(), name: cleanName, roll: cleanRoll },
    ]);
    return "";
  };

  // Removes the student from the list and from favourites
  const removeStudent = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    setFavourites((prev) => prev.filter((s) => s.id !== id));
  };

  const addFavourite = (student) => {
    setFavourites((prev) =>
      prev.some((s) => s.id === student.id) ? prev : [...prev, student]
    );
  };

  const removeFavourite = (id) => {
    setFavourites((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <StudentContext.Provider
      value={{
        students,
        favourites,
        addStudent,
        removeStudent,
        addFavourite,
        removeFavourite,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export const useStudents = () => useContext(StudentContext);