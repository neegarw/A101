import { Outlet } from "react-router-dom"
import Footer from "../componets/Footer/Footer"
import Header from "../componets/Header/Header"

function Landing() {
  return (
    <div>
        <Header />
        <Outlet />
        <Footer />
    </div>
  )
}

export default Landing