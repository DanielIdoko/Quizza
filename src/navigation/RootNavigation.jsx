import React, { lazy } from 'react'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'


// Pages import
const Layout = lazy(() => import("../pages/Layout"))
const Home = lazy(() => import("../pages/Home"))
const Notes = lazy(() => import("../pages/Notes"))
const Scores = lazy(() => import("../pages/Scores"))

const RootNavigation = () => {
  const router = createBrowserRouter(createRoutesFromElements(
    <Route to="/" element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="notes" element={<Notes />} />
      <Route path="scores" element={<Scores />} />
    </Route>
  ))

  return (<RouterProvider router={router} />
  )
}

export default RootNavigation
