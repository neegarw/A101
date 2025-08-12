import { Link, NavLink } from "react-router-dom";
import { FaRegUser } from "react-icons/fa";
import { CiGift } from "react-icons/ci";
import { PiShoppingCartSimpleBold } from "react-icons/pi";
import { VscHeart, VscHeartFilled } from "react-icons/vsc";
import LoginModal from "../../auth/Login";
import { useState } from "react";
import RegisterModal from "../../auth/Register";

function HeaderTop() {
  const [modalOpen, setModalOpen] = useState(null);

  const openLogin = () => setModalOpen("login");
  const openRegister = () => setModalOpen("register");
  const closeModal = () => setModalOpen(null);
  return (
    <header className="w-full bg-gradient-to-r from-[#71E6F5] to-[#02BBD3]">
      <div className="container px-1.5 py-2 mx-auto flex justify-between items-center">
        <nav id="menu" className="flex justify-start gap-1 sm:gap-1 md:gap-1">
          <NavLink to="/main" className="bg-[#dafbff] py-2 sm:py-3 md:py-3 px-0 w-[90px] sm:w-[130px] md:w-[160px] rounded-md flex justify-center items-center">
            <img
              src="https://rio.a101.com.tr/dbmk89vnr/CALL/Image/get/a101-logo-2_256x256.svg"
              alt="A101 Logo"
              className="w-17 sm:w-16 md:w-20"
            />
          </NavLink>
          <NavLink to="/" className="bg-[#dafbff] py-2 sm:py-3 md:py-3 px-0 w-[90px] sm:w-[130px] md:w-[160px] rounded-md flex justify-center items-center">
            <img
              src="https://rio.a101.com.tr/dbmk89vnr/CALL/Image/get/extra-logo_512x512.svg"
              alt="A101 Extra"
              className="w-17 sm:w-16 md:w-20"
            />
          </NavLink>
          <NavLink to="/kapida" className="bg-[#dafbff] py-2 sm:py-3 md:py-3 px-0 w-[90px] sm:w-[130px] md:w-[160px] rounded-md flex justify-center items-center">
            <img
              src="https://rio.a101.com.tr/dbmk89vnr/CALL/Image/get/kapida-logo_512x512.svg"
              alt="A101 Kapida"
              className="w-17 sm:w-16 md:w-20"
            />
          </NavLink>
        </nav>
        <div className="hidden lg:flex items-center gap-2 font-medium">
          <Link
            to='/wishlist'
            className="group text-[25px] text-white hover:text-white transition z-40 cursor-pointer ">
            <VscHeart className="block group-hover:hidden" />
            <VscHeartFilled className=" hidden group-hover:block" />
          </Link>
          <Link
            to="/basket"
            className="group text-[25px] text-white hover:text-white transition z-40 cursor-pointer ">
            <PiShoppingCartSimpleBold />
          </Link>
          <button className="px-3 sm:px-4 bg-[#F4F6FA] py-2.5 sm:py-3 gap-1 rounded-[30px] flex items-center text-[#00BAD3] text-sm sm:text-[14px] hover:bg-[#e1e8f0] transition-all duration-200 cursor-pointer">
            <CiGift className="text-lg sm:text-xl" />
            <span>Kampanyalar</span>
          </button>
          <button
            onClick={openLogin}
            className="px-3 sm:px-4 bg-[#F4F6FA] py-2.5 sm:py-3 gap-1 rounded-[30px] flex items-center text-[#00BAD3] text-sm sm:text-[14px] hover:bg-[#e1e8f0] transition-all duration-200 cursor-pointer"
          >
            <FaRegUser className="text-lg sm:text-xl" />
            <span>Giriş yap</span>
          </button>

          {modalOpen === "login" && <LoginModal onClose={closeModal} openRegister={openRegister} />}
          {modalOpen === "register" && <RegisterModal onClose={closeModal} openLogin={openLogin} />}
        </div>
      </div>
    </header>
  );
}

export default HeaderTop;
