import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import MainLayaout from './Layaout /MainLayaout'
import Contact from './Pages/Contact'
import Home from './Pages/Home'
function App() {

  const routes = createBrowserRouter([
    {
      path: "/",
      element :<MainLayaout/>,
      children :[
        {
        index : true,
        element : <Home/>
      },{
        path:'/contact',
        element:<Contact/>
      }
      ]
    }
  ])
  
  return (
    <RouterProvider router={routes}/>
  )
}

export default App
