import { createBrowserRouter, RouterProvider } from "react-router";
import Header from "./components/Header";
import Nput from "./components/Nput";
import { RefHook } from "./components/RefHook";
import StateTest from "./components/StateTest";
import TextForm from "./components/TextForm";
import { Timer } from "./components/Timer";
import { ThemeProvider } from "./context/ThemeContext";



function App() {
  
  const router = createBrowserRouter([
    {
      path : '/',
      element : <p>Hello react router v7</p>
    }
  ])

  const name = 'Louis';

  return (
    
    <ThemeProvider>
      <div className="p-6">
      {/* <StateTest/> */}
      {/* <RefHook/> */}
      {/* <Timer/> */}
      </div>
      <RouterProvider router={router}/>
    </ThemeProvider>

  );
}

export default App
