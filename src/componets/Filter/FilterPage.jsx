import { Link, useParams } from 'react-router-dom'
import { useEffect, useState, useMemo } from 'react';
import { getAllProductsByCategory, getAllProductsBySubCategory } from '../../services/api';
import { TbArrowsDownUp } from 'react-icons/tb';
import { FaCheck } from 'react-icons/fa';
import { IoShareSocialSharp } from 'react-icons/io5';
import { IoIosArrowDown } from 'react-icons/io';
import { Pagination } from 'antd';
import { scrollYuxari } from '../../utils/ScrolTop';
import Card from '../Card/Card';
import Categories from '../Category/Categories';
import FilterSkeleton from './FilterSkeleton';
import ShareModal from '../SocialPlatform/SocialPlatforms';

function FilterPage() {
    const [result, setResult] = useState([]);
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [sortType, setSortType] = useState('recommended');
    const { id } = useParams()
    const [limit, setLimit] = useState(12);
    const [obj, setObj] = useState([])
    const [page, setPage] = useState(1);
    const [isShareModalOpen, setIsShareModalOpen] = useState(false);
    const data = result.length > 0 ? result[0] : null;
    const isSubCategory = location.pathname.startsWith('/subfilter');
    const shareLink = `${window.location.origin}${isSubCategory ? '/subfilter/' : '/filter/'}${id}`;

    useEffect(() => {
        const fetchProducts = async () => {
            let res;
            if (isSubCategory) {
                res = await getAllProductsBySubCategory(id, limit, page);
            } else {
                res = await getAllProductsByCategory(id, limit, page);
            }

            setResult(res.products || []);
            setObj({
                totalProducts: res.totalProducts || 0,
                totalPages: res.totalPages || 1,
                currentPage: res.currentPage || 1,
            });
        };

        fetchProducts();
    }, [id, limit, page, isSubCategory]);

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

    const categories = [
        { id: '2', ad: 'Elektronik' },
        { id: '15', ad: 'Ev & Yaşam' },
        { id: '21', ad: 'Giyim & Aksesuar' },
        { id: '36', ad: 'Oto & Bahçe & Yapı' },
        { id: '41', ad: 'Anne & Bebek & Oyuncak' },
        { id: '60', ad: 'Kozmetik & Kişisel Bakım' },
        { id: '75', ad: 'Kitap & Kırtasiye' },
        { id: '80', ad: 'Market' }
    ];

    const selectedCategory = categories.find(category => category.id == id)

    if (result.length === 0) {
        if (isSubCategory) {
            return (
                <div className="flex flex-col items-center justify-center h-[50vh] text-center">
                    <h2 className="text-2xl font-semibold text-red-600 mb-4">Stokta Tükendi!</h2>
                    <p className="text-lg text-gray-600 mb-6">Aradığınız ürün şu anda mevcut değil.</p>
                    <Link to='/'
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full transition"
                    >
                        A101 Ekstra Ana Sayfaya Dön
                    </Link>
                </div>
            )
        }
        return <FilterSkeleton />
    }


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
                <div className='flex container mx-auto md:py-10 py-3 gap-6'>
                    <Categories />
                    <div className='bg-[#F4F6FA] md:py-3 py-3 flex flex-col items-center'>
                        <div className="bg-gray-100 min-h-screen container mx-auto">
                            <div className="mb-4 text-gray-700 text-lg px-2 sm:px-0">
                                {selectedCategory ? (
                                    <span className="font-medium ">
                                        <span className='font-bold text-red-800'>{selectedCategory.ad}</span> için {obj.totalProducts} ürün bulundu
                                    </span>
                                ) : (
                                    <span className="font-medium ">
                                        {obj.totalProducts} ürün bulundu
                                    </span>
                                )}
                            </div>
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
                                    className="text-[17px] flex gap-1 items-center px-2 sm:px-0">
                                    <IoShareSocialSharp />
                                    <span>Paylaş</span>
                                </button>
                            </div>
                            <div className="flex flex-wrap w-full sm:justify-between justify-center ">
                                {sortedResults.map((item) => (
                                    <Card key={item.id} {...item} size="large" />
                                ))}

                            </div>
                        </div>
                        <Pagination
                            onChange={(cur, pageSize) => {
                                setPage(cur);
                                setLimit(pageSize);
                                scrollYuxari();
                            }}
                            total={obj.totalProducts}
                            current={page}
                            pageSize={limit}
                            showSizeChanger
                            pageSizeOptions={[10, 20, 30, 40, 50, obj.totalProducts || 100]}
                        />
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
        </>
    );
}

export default FilterPage;
