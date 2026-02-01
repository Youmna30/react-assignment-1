
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import NavBar from './Components/NavBar/NavBar'
import Layout from './Pages/Layout/Layout'
import About from './Pages/About/About'
import Home from './Pages/Home/Home'
import Portfolio from './Pages/Portfolio/Portfolio'
import Contact from './Pages/Contact/Contact'

function App() {

 const router =  createBrowserRouter([
  {path:"", element:<Layout />, children:[
    {path:"",element:<Home />},
    {path:"/about",element:<About />},
    {path:"/portfolio",element:<Portfolio />},
    {path:"/contact",element:<Contact />},
    {path:"*",element:<div></div>}
    

  ]}
 ])

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
