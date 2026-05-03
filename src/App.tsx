import { createBrowserRouter, RouterProvider } from "react-router";
import Header from "./components/Header";
import Nput from "./components/Nput";
import { RefHook } from "./components/RefHook";
import StateTest from "./components/StateTest";
import TextForm from "./components/TextForm";
import { Timer } from "./components/Timer";
import { ThemeProvider } from "./context/ThemeContext";
import AboutPage from "./pages/AboutPage";
import HomePage from "./pages/HomePage";
import MainLayout from "./layouts/MainLayout";
import UserPage from "./pages/UserPage";
import { userLoader } from "./loaders/userLoader";
import { searchUserAction } from "./actions/search-user-action";
import Infopage from "./pages/Infopage";



function App() {
  
  const router = createBrowserRouter([
    {
      path : '/',
      element : <MainLayout/>,
      children : [
        {
          
          index : true,
          element : <HomePage/>
        },
        {
          path : '/about',
          element : <AboutPage/>
        },
        {
          path : '/user',
          element : <UserPage/>,
          loader : userLoader,
          action : searchUserAction,
        },
        {
            // dynamic ဝင်လာမယ့် အရာတွေ
          path : '/user/:id',
          element : <Infopage/>,
        }
            
          ]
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
