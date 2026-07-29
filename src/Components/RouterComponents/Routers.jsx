import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from '../../App'
import Home from '../Pages/Home'
import Login from '../Auth/Login'
import Register from '../Auth/Register'
import ForgotPassword from '../Auth/ForgotPassword'
import PublicRouters from './PublicRouters'
import ProfileContainer from '../ProfileComponents/ProfileContainer'
import Profile from '../ProfileComponents/ProfilePages/Profile'
import UpdateProfile from '../ProfileComponents/ProfilePages/UpdateProfile'
import PrivateRouters from './PrivateRouters'
import UpdateProfilePhoto from '../ProfileComponents/ProfilePages/UpdateProfilePhoto'
import AdminContainer from '../AdminComponents/AdminContainer'
import UpdatePassword from '../ProfileComponents/ProfilePages/UpdatePassword'
import DeleteAccount from '../ProfileComponents/ProfilePages/DeleteAccount'
import Albums from '../Pages/AlbumComponents/Albums'
import AlbumDetails from '../Pages/AlbumComponents/AlbumDetails'

const allRoutes = createBrowserRouter([
    {
        path:'/',
        element:<App />,
        children:[
            {
                path:'/',
                element:<Home/>,
                children: [
                    {
                        path:'/',
                        element:<Albums/>
                    },
                    {
                        path:'/album/:id',
                        element:<AlbumDetails/>
                    }
                ]
            },
            {
                path:'/login',
                element:
                <PublicRouters>
                    <Login/>
                </PublicRouters>
            },
            {
                path:'/addAlbum',
                element:<AdminContainer/>
            },
            {
                path:'/register',
                element:<Register/>
            },
            {
                path:'/forgot',
                element:<ForgotPassword/>
            },
            {
  path: '/profile',
  element: (
    <PrivateRouters>
      <ProfileContainer />
    </PrivateRouters>
  ),
  children: [
    {
      path: '', // 👈 This will render by default at /profile
      element: <Profile />,
    },
    {
      path: 'updatedProfile',
      element: <UpdateProfile />,
    },
    {
      path: 'updatedProfilePhoto',
      element: <UpdateProfilePhoto />,
    },
    {
      path: 'updatedPassword',
      element: <UpdatePassword />,
    },
    {
      path: 'deleteAccount',
      element: <DeleteAccount />,
    },
  ],
}

              
        ]
    }
])
const Routers = () => {
  return (
    <RouterProvider router={allRoutes}/>
  )
}


export default Routers