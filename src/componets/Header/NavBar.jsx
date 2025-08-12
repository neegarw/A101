import { useState } from "react"
import { FaRegUser } from "react-icons/fa"
import { PiShoppingCartSimpleBold } from "react-icons/pi"
import { RiHomeSmile2Line, RiMenuSearchLine } from "react-icons/ri"
import { VscHeart, VscHeartFilled } from "react-icons/vsc"
import { Link, NavLink } from "react-router-dom"
import LoginModal from "../../auth/Login"
import RegisterModal from "../../auth/Register"

function NavBar() {
    const [modalOpen, setModalOpen] = useState(null); // 'login', 'register', null

    const openLogin = () => setModalOpen("login");
    const openRegister = () => setModalOpen("register");
    const closeModal = () => setModalOpen(null);
    return (
        <>
            <div id="navMenu" className="flex w-full justify-between p-4 text-[#8D939C] lg:hidden fixed bottom-0 left-0 border-t-1 bg-white border-gray-200 z-[9999]">
                <NavLink to='/' end className="flex flex-col items-center gap-1">
                    <span className="text-[1.5rem]"><RiHomeSmile2Line /></span>
                    <span className="text-[9px]">Ana sayfa</span>
                </NavLink>
                <NavLink to='/kateqoriler' className="flex flex-col items-center gap-1">
                    <span className="text-[1.5rem]"><RiMenuSearchLine /></span>
                    <span className="text-[9px]">Kategoriler</span>
                </NavLink>
                <NavLink to="/basket" className="flex flex-col items-center gap-1">
                    <span className="text-[1.5rem]"><PiShoppingCartSimpleBold /></span>
                    <span className="text-[9px]">Sepetim</span>
                </NavLink>
                <Link to='/wishlist' className="group text-[25px] transition z-40 cursor-pointer  flex flex-col items-center gap-1">
                    <VscHeart className="block group-hover:hidden" />
                    <VscHeartFilled className=" hidden group-hover:block" />
                    <span className="text-[9px]">Favoriler</span>
                </Link>
                <NavLink
                    onClick={openLogin}
                    className="flex flex-col items-center gap-1">
                    <span className="text-[1.5rem]"><FaRegUser /></span>
                    <span className="text-[9px]">Hesabım</span>
                </NavLink>
                {modalOpen === "login" && <LoginModal onClose={closeModal} openRegister={openRegister} />}
                {modalOpen === "register" && <RegisterModal onClose={closeModal} openLogin={openLogin} />}
            </div>
        </>
    )
}

export default NavBar