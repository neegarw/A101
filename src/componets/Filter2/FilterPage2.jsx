import { useParams } from 'react-router-dom'
import { useEffect, useState, useMemo } from 'react';
import { TbArrowsDownUp } from 'react-icons/tb';
import { FaCheck } from 'react-icons/fa';
import { IoShareSocialSharp } from 'react-icons/io5';
import { IoIosArrowDown } from 'react-icons/io';
import { getAllProducts } from '../../services/api';
import Card from '../Card/Card';
import Categories from '../Category/Categories';
import ShareModal from '../SocialPlatform/SocialPlatforms';

function FilterPage2() {
    const [result, setResult] = useState([]);
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [sortType, setSortType] = useState('recommended');
    const { id } = useParams()
    const limit = 15

    const shareLink = `${window.location.origin}/sliderDetail/${id}`;
    const [isShareModalOpen, setIsShareModalOpen] = useState(false);
    const data = result.length > 0 ? result[0] : null;

    const isSubCategory = location.pathname.startsWith('/subfilter');

    useEffect(() => {
        const fetchProducts = async () => {
            let res;
            res = await getAllProducts(limit, id)
            setResult(res.products || []);
        };

        fetchProducts();
    }, [id, limit, isSubCategory]);

    function openFilter() {
        setIsFilterOpen(true);
    }
    function closeFilter() {
        setIsFilterOpen(false);
    }
    const sortedResults = useMemo(() => {
        let sorted = [...result];
        if (sortType === 'highToLow') {
            sorted.sort((a, b) => b.price - a.price);
        } else if (sortType === 'lowToHigh') {
            sorted.sort((a, b) => a.price - b.price);
        }
        return sorted;
    }, [result, sortType]);

    return (
        <>
            <div className='bg-[#F4F6FA]'>
                <div onClick={openFilter} className='block lg:hidden top-0 bg-white w-full border-1 border-gray-100'>
                    <div className='container mx-auto flex items-center gap-2 text-[17px] py-2 justify-center'>
                        <TbArrowsDownUp />
                        <span>Sırala</span>
                    </div>
                </div>
                {isFilterOpen && (
                    <>
                        <div
                            className="fixed inset-0 bg-black bg-opacity-50 z-[10000]"
                            onClick={closeFilter}
                            style={{ opacity: 0.5 }}
                        ></div>

                        <div className="fixed bottom-0 flex flex-col justify-center items-center left-0 w-full bg-white z-[100001] rounded-t-2xl p-4">
                            <hr onClick={closeFilter} className='w-[30px] h-[3px] bg-gray-300 border-0 rounded-[3px]' />
                            <div className='flex justify-between items-center mb-4 gap-3 w-full'>
                                <span className="text-lg font-semibold">Sırala</span>
                            </div>
                            <div className='flex flex-col gap-2 text-gray-800 text-sm w-full'>
                                <div
                                    onClick={() => setSortType('recommended')}
                                    className='flex justify-between items-center gap-2 cursor-pointer'
                                >
                                    <span>Önerilen</span>
                                    {sortType === 'recommended' && <FaCheck className='text-green-500' />}
                                </div>
                                <div
                                    onClick={() => setSortType('highToLow')}
                                    className='flex justify-between items-center gap-2 cursor-pointer'
                                >
                                    <span>Fiyatı Yüksekten Düşüğe</span>
                                    {sortType === 'highToLow' && <FaCheck className='text-green-500' />}
                                </div>
                                <div
                                    onClick={() => setSortType('lowToHigh')}
                                    className='flex justify-between items-center gap-2 cursor-pointer'
                                >
                                    <span>Fiyatı Düşükten Yükseğe</span>
                                    {sortType === 'lowToHigh' && <FaCheck className='text-green-500' />}
                                </div>
                            </div>
                        </div>
                    </>
                )}
                <div className='flex container mx-auto py-10'>
                    <Categories />
                    <div>

                        <div className='bg-[#F4F6FA] md:p-5 p-3 flex flex-col items-center'>
                            <div className="bg-gray-100 min-h-screen container mx-auto">
                                <div className="flex items-center justify-between mb-6">
                                    <div className="lg:flex hidden items-center gap-2 relative bg-white outline-none rounded-full border-1 border-gray-200">
                                        <TbArrowsDownUp className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                                        <select
                                            className="pl-10 pr-3 py-1 w-[200px] text-sm appearance-none focus:outline-none"
                                            value={sortType}
                                            onChange={(e) => setSortType(e.target.value)}
                                        >
                                            <option value='recommended'>Önerilen</option>
                                            <option value='lowToHigh'>En Düşük Fiyat</option>
                                            <option value='highToLow'>En Yüksek Fiyat</option>
                                        </select>
                                        <IoIosArrowDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" />
                                    </div>

                                    <button
                                        onClick={() => setIsShareModalOpen(true)}
                                        className="text-[17px] flex gap-1 items-center">
                                        <IoShareSocialSharp />
                                        <span>Paylaş</span>
                                    </button>
                                </div>
                                <div className="flex flex-wrap sm:justify-between justify-center gap-1 md:gap-2">
                                    {sortedResults.map((item) => (
                                        <Card key={item.id} {...item} size="large" />
                                    ))}
                                </div>
                            </div>
                            {isShareModalOpen && data && (
                                <ShareModal
                                    message={`Şu ürüne bak: ${data.name} - ${shareLink}`}
                                    shareLink={shareLink}
                                    onClose={() => setIsShareModalOpen(false)}
                                />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default FilterPage2;
