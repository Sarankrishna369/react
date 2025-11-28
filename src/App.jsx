import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
// import Addusers from "./Addusers.jsx";
// import Viewtable from "./Viewtable.jsx";
// import Edituser from "./Edituser.jsx"; 
import Testapi from "./Testapi";
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* <Route path="/" element={<Addusers />} />
          <Route path="/v" element={<Viewtable />} />
          <Route path="/e" element={<Edituser />} /> */}
          <Route path="/" element={<Testapi/>} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
