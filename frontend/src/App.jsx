import Home from "./Home"
import Login from "./Login"
import Modify from "./Modify";
import Navbar from "./Navbar"
import { BrowserRouter, Routes, Route,Navigate } from 'react-router-dom';
import Signup from "./Signup";

function App() {

 

  return (
    <>


     <BrowserRouter>
     
      <Navbar />
      <Routes>
        <Route path="/" element={<Protected><Home /></Protected>} />
        <Route path="/login" element={<Public><Login /></Public>} />
        <Route path="/register" element={<Signup />} />
        <Route path="/modify/:id" element={
          <Protected>
              <Modify />
            </Protected>
          } />
        <Route path="*" element={<div><h1>404 Page Not Found</h1></div>} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App

function Protected({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
function Public({ children }) {
  const token = localStorage.getItem("token");

  if (token) {
    return <Navigate to="/" replace />;
  }

  return children;
}