import { FaSearch } from 'react-icons/fa'
import { useEffect, useState } from 'react'
import { getAllProductsByName } from '../../services/api'
import { Link, useNavigate } from 'react-router-dom'
import { useRef } from 'react';



function HeaderBottom() {
    const [isTyping, setIsTyping] = useState(false)
    const [search, setSearch] = useState([])
    const [inpVal, setInpVal] = useState("")
    const wrapperRef = useRef(null);

    useEffect(() => {
        const delayDebounce = setTimeout(() => {
            if (inpVal.trim().length > 1) {
                getAllProductsByName(inpVal).then(res => {
                    setSearch(res.products.slice(0, 6))
                })
            } else {
                setSearch([])
            }
        }, 100)

        return () => clearTimeout(delayDebounce)
    }, [inpVal])
    useEffect(() => {
        function handleClickOutside(event) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setSearch([]);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);
    const navigate = useNavigate()
    function handleSearch() {
        navigate(`/search/${inpVal}`);
        setInpVal('');
        setSearch([]);
    }

    return (
        <div className='container mx-auto py-3'>
            <div className="relative w-full mx-auto">
                <FaSearch
                    onClick={inpVal.trim() ? handleSearch : undefined}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-lg" />

                <input
                    type="text"
                    value={inpVal}
                    onChange={(e) => {
                        setIsTyping(e.target.value.length > 0)
                        setInpVal(e.target.value)

                    }}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            e.preventDefault();
                            handleSearch();
                        }
                    }}
                    placeholder={!isTyping ? "Aramak istediğin ürünü yaz..." : ""}
                    className="w-[95%] lg:w-full mx-auto block py-2.5 pl-12 pr-4 text-center text-gray-700 placeholder-gray-400 rounded-full border border-gray-200 outline-none bg-white transition-all duration-300 cursor-pointer"
                />

                {search.length > 0 && (
                    <div
                        ref={wrapperRef}
                        className='absolute top-[100%] left-0 bg-white w-[70%] min-h-[350px] rounded-[20px] shadow-[0_4px_10px_rgba(0,0,0,0.6)] z-[9999999] p-5 xl:flex hidden gap-6'>
                        <div className='w-[30%] text-sm'>
                            <div className='mb-4'>
                                <span className='font-bold text-[#00BAD3]'>Popüler Kategoriler</span>
                                <ul className='text-gray-600'>
                                    <li>Telefon</li>
                                    <li>Televizyon</li>
                                    <li>Bisiklet</li>
                                    <li>Valiz</li>
                                    <li>Televizyon</li>
                                </ul>
                            </div>
                            <div>
                                <span className='font-bold text-[#00BAD3]'>Popüler Aramalar</span>
                                <ul className='text-gray-600'>
                                    <li>Stanley</li>
                                    <li>Klima</li>
                                    <li>Telefon</li>
                                    <li>Crocs</li>
                                    <li>Derin Dondurucu</li>
                                </ul>
                            </div>
                        </div>

                        <div className='flex flex-col w-[70%] gap-2'>
                            <span className='font-bold text-[#00BAD3]'>Arama Sonunçları</span>
                            <div className=' grid grid-cols-3 gap-4'>
                                {search.map(item => (
                                    <Link
                                        key={item.id}
                                        to={`detail/${item.id}`}
                                        className='flex flex-col justify-between min-h-[260px] text-[12px] gap-[10px] border border-gray-300 p-3 rounded-md shadow-[0_2px_6px_rgba(0,0,0,0.1)]'>
                                        <div className='w-full'>
                                            <img className='w-full h-[150px] object-cover rounded-md' src={item.imageUrl} alt="photo" />
                                        </div>
                                        <p> {item.name}</p>
                                        <p className='text-[18px] font-bold text-red-600'>₺ {item.price},00</p>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default HeaderBottom
