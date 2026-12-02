import React from 'react'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Login from './Login'
import Browse from './Browse'

const Body = () => {

    console.log("Body Showed")

    const AppRouter = createBrowserRouter(
      [
        {
            path:"/",
            element:<Login/>
        },
        {
            path:"/browse",
            element:<Browse/>
        }
      ]
        
    )
  return (
    <RouterProvider router={AppRouter} />
  )
}

export default Body