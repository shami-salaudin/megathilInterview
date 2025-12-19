import { useEffect, useState } from "react";

function App() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/students")
      .then(res => res.json())
      .then(data => setStudents(data));
  }, []);

  return (
    <div>
      <h2>Students</h2>
      {students.map(s => (
        <p key={s.id}>{s.name}</p>
      ))}
    </div>
  );
}

export default App;
