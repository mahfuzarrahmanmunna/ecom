import React from 'react';
import { BrowserRouter } from 'react-router-dom'; // ✅ fix here
import Sidebar from "./Components/Sidebar/Sidebar";

const App = () => {
  return (
    <BrowserRouter>
      <div>
        <Sidebar />
      </div>
    </BrowserRouter>
  );
};

export default App;
