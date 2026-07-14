import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.scss";
import Main from "./routes/Main/Main";
import User from "./routes/User/User";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/user/:id" element={<User />} />
        <Route path="*" element={<Main />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
