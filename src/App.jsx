import { Route, Routes, useLocation } from "react-router-dom"
import Main from "./componets/Main/Main"
import WishList from "./componets/WishList/WishList"
import DetailPage from "./componets/Detail/DetailPage"
import SearchPage from "./componets/Search/SearchPage"
import { useEffect } from "react"
import { scrollYuxari } from "./utils/ScrolTop"
import Error from "./componets/Error/Error"
import CategoryForMobile from "./componets/Header/Categories/CategoryForMobile"
import FilterPage from "./componets/Filter/FilterPage"
import { ToastContainer } from "react-toastify"
import Basket from "./componets/Basket/Basket"
import FilterPage2 from "./componets/Filter2/FilterPage2"
import { Toaster } from "react-hot-toast"
import Landing from "./layout/Landing"
import UserDashboard from "./user/UserDashboard"
import AuthVerify from "./auth/AuthVerify"

function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    scrollYuxari()
  }, [pathname])

  return (
    <>
      <ToastContainer />
      <Toaster
        toastOptions={{
          style: {
            zIndex: 999999,
          }
        }}
        position="top-right"
        reverseOrder={false}
      />
      <Routes>
        <Route path="/" element={<Landing />}>
          <Route path="/" element={<Main />} />
          <Route path="/wishlist" element={<WishList />} />
          <Route path="/basket" element={<Basket />} />
          <Route path="/kateqoriler" element={<CategoryForMobile />} />
          <Route path="/detail/:id" element={<DetailPage />} />
          <Route path="/filterPage/:id" element={<FilterPage2 />} />
          <Route path="/search/:searchValue" element={<SearchPage />} />
          <Route path="/filter/:id" element={<FilterPage />} />
          <Route path="/subfilter/:id" element={<FilterPage />} />
          <Route path="/*" element={<Error />} />
        </Route>
          <Route path="/user" element={<AuthVerify />}>
            <Route index element={<UserDashboard />} />
          </Route>
      </Routes>
    </>
  )
}

export default App