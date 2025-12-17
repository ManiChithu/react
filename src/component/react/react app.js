import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import About from "./component/aboutt";
import Projects from "./component/projects";
import Resume from "./component/resume";
import Contact from "./component/contact";
import Hello from "./component/navbar";

function App(){
  return(
    <>
    <div>
    <BrowserRouter>
    <Hello/>
    <Routes>
    <Route path="/aboutt" element={<About/>}/>
    <Route path="/projects" element={<Projects/>}/>
    <Route path="/resume" element={<Resume/>}/>
    <Route path="/contact" element={<Contact/>}/>
    </Routes>
    </BrowserRouter>
    </div>
    </>
  )
}


export default App;
