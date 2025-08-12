import { FiSettings } from "react-icons/fi";
import { GiMagnifyingGlass } from "react-icons/gi";
import { IoSettings } from "react-icons/io5";
import { TbSettings } from "react-icons/tb";
import { Link } from "react-router-dom";


const Error = () => {
    return (
        <section className="flex flex-col items-center w-full mx-auto h-full p-16 dark:bg-gray-50 dark:text-gray-800">
            <div className="relative w-[250px] text-center mx-auto">
                <div className="flex right-[-87px] top-[-130px] w-[170px] z-0 h-[250px] absolute space-x-4 items-center justify-center p-6">
                    <FiSettings className="text-[70px]  absolute text-[#D8DFE7]" />
                    <IoSettings className="text-[50px] bottom-[40px] right-[40px] absolute text-[#D8DFE7]" />
                    <TbSettings className="text-[30px] bottom-[70px] right-[30px] absolute text-[#D8DFE7]" />
                </div>
                <div className="bg-white w-[240px] h-[145px] rounded-2xl z-1 relative flex items-center justify-center">
                    <div className="bg-white border-[#F4F6FA] border-5 rounded-2xl w-[95%] h-[90%] m-auto flex flex-col justify-center items-center ">
                        <hr className="border-0 w-[80%] h-[10px] rounded-2xl bg-[#ECEEF2] m-1" />
                        <hr className="border-0 w-[80%] h-[10px] rounded-2xl bg-[#ECEEF2] m-1" />
                        <span className="text-[#00BAD3] text-[32px] font-extrabold">404</span>
                    </div>
                </div>
                <div className="relative top-[-50px] z-2 left-[-40px]">
                    <GiMagnifyingGlass className="text-[100px] text-[#00bad3]" />
                </div>
            </div>
            <div className="font-bold text-[23px]">Maalesef şu anda böyle bir sayfa bulunmuyor.</div>
            <Link to="/" className="px-4 py-2 bg-[#00bad3] my-2 rounded-full text-white">A101 Extraya geri dön</Link>
        </section>
    );
};

export default Error;
