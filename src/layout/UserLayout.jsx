import HeaderUser from '../user/HeaderUser'
import { Outlet } from 'react-router-dom'
import FooterUser from '../user/FooterUser'

function UserLayout() {
  return (
    <div>
        <HeaderUser />
        <Outlet />
        <FooterUser />
    </div>
  )
}

export default UserLayout