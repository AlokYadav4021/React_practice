import React, { useState } from "react";

function Student() {
  let [student, setStudent] = useState({
    name: "Alok",
    id: 1,
    course: "React",
  });

  function change() {
    setStudent({
      name: "CJ",
      id: 2,
      course:"JavaScript"

    });
  }
  return (
    <div>
      <h1>{student.name}</h1>
      <h1>{student.id}</h1>
      <h1>{student.course}</h1>
      <button onClick={change}>Click</button>
    </div>
  );
}

export default Student;
