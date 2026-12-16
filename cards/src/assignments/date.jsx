import React, { useState } from "react";

function Cdate() {
  let [cdate, setCdate] = useState(new Date());

  function changeD() {
    let newDate = new Date(cdate);
    newDate.setDate(newDate.getDate() + 1);
    setCdate(newDate);
  }

  return (
    <>
      <h1>{cdate.toDateString()}</h1>
      <button onClick={changeD}>Change Date</button>
    </>
  );
}

export default Cdate;
