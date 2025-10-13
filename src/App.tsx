import { Route, Routes } from "react-router-dom"
import Login from "./pages/auth/Login"
import AuthLayout from "./components/authLayout/Layout"
import Register from "./pages/auth/Register"
import Home from "./pages/home/Home"
import Movie from "./pages/Movie"
import Layout from "./components/home/Layout"

const App = () => {
  return (
    <Routes>
      <Route path="/auth" element={<AuthLayout />}>
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      </Route>
      <Route path="/explore" element={<Layout />}>
        <Route path="home/:city" element={<Home />} />
        <Route path="home/:city/:movie" element={<Movie />} />
      </Route>
    </Routes>
  )
}
export default App