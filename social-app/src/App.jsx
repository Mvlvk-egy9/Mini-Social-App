import { useContext, useState } from 'react'
import './App.css'
import TailWind from './components/TailWind/TailWind'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import LayOut from './components/LayOut/LayOut';
import Home from './components/Home/Home';
import Profile from './components/Profile/Profile';
import LogIn from './components/LogIn/LogIn';
import Register from './components/Register/Register';
import NotFound from './components/NotFound/NotFound';
import Protected from './components/Protected/Protected';
import { QueryClient , QueryClientProvider} from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { UserDataProvider } from './Context/UserToken';
import PostDetails from './components/PostDetails/PostDetails';
import { Toaster } from 'react-hot-toast';
import ChangePassword from './components/ChangePassword/ChangePassword';
let query = new   QueryClient();
let project = createBrowserRouter([
  {path:'' , element:<LayOut/> , children:[
    {index:true , element:<Protected><Home/></Protected> },
    {path:"profile" , element:<Protected><Profile/></Protected>},
    {path:"postDetails/:postId" , element:<Protected><PostDetails/></Protected>},
    {path:"change-password" , element:<Protected><ChangePassword/></Protected>},
    {path:"login" , element:<LogIn/>},
    {path:"register" , element:<Register/>},
    {path:"*" , element:<NotFound/>},
  ]}
])
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <UserDataProvider>
      <QueryClientProvider client={query}>
        <RouterProvider router={ project }/> 
        <Toaster /> 
        <ReactQueryDevtools/>
      </QueryClientProvider>
    </UserDataProvider>
    </>
  )
}

export default App
