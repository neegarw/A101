import { Share2, Lock, Store, Building2, MapPin } from 'lucide-react';
import { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getAllProductsById } from '../../services/api';
import DetailSkeleton from './DetailSkeleton';
import { GoHeart, GoHeartFill } from 'react-icons/go';
import { toast } from 'react-toastify';
import { WISHLIST } from '../../context/WishContext';
import { BASKET } from '../../context/BasketContext';
import ShareModal from '../SocialPlatform/SocialPlatforms';

function DetailPage() {
    const { id } = useParams();
    const [data, setData] = useState(null);
    const { addToWishList, wish, deleteWish } = useContext(WISHLIST);
    const { addToCart, basket, increment } = useContext(BASKET);
    const [isShareModalOpen, setIsShareModalOpen] = useState(false);
    const shareLink = `${window.location.origin}/detail/${id}`;


    useEffect(() => {
        getAllProductsById(id).then(res => setData(res));
    }, [id]);

    const isWished = wish.some(item => item.id === Number(id));

    const handleWishClick = (e) => {
        e.preventDefault();
        if (isWished) {
            deleteWish(Number(id));
            toast.info('Favorilerden silindi!', { autoClose: 1500 });
        } else {
            addToWishList({
                id: Number(id),
                name: data.name,
                price: data.discount && data.totalPrice ? data.totalPrice : data.price,
                imageUrl: data.imageUrl[0],
                discount: data.discount,
                totalPrice: data.totalPrice
            });
            toast.success('Favorilere eklendi!', { autoClose: 1500 });
        }
    };

    const handleBasketClick = () => {
        const isBasketItem = basket.find(item => item.id === Number(id));

        if (isBasketItem) {
            increment(Number(id));
            toast.success('Sepete eklendi!', { autoClose: 1500 });
        } else {
            addToCart({
                id: Number(id),
                name: data.name,
                price: data.discount && data.totalPrice ? data.totalPrice : data.price,
                imageUrl: data.imageUrl[0],
                discount: data.discount,
                totalPrice: data.totalPrice
            });
            toast.success('Sepete eklendi!', { autoClose: 1500 });
        }
    };

    const handleShareClick = () => {
        setIsShareModalOpen(true);
    };

    const closeShareModal = () => {
        setIsShareModalOpen(false);
    };

    if (!data) return <DetailSkeleton />;

    const finalPrice = data.discount && data.totalPrice ? data.totalPrice : data.price;

    return (
        <div className='bg-[#F4F6FA] p-2 sm:p-0'>
            <div className='container mx-auto py-6'>
                <div className='flex justify-between items-start flex-wrap gap-4'>
                    <div className='flex flex-col gap-3 w-full lg:w-[45%]'>
                        <div className='h-auto'>
                            <img className='w-full rounded-3xl object-cover' src={data.imageUrl[0]} alt={data.name} />
                        </div>
                        <div className='w-[50px] mx-auto h-[50px] border-1 rounded-xl border-[#00BAD3]'>
                            <img className='w-full object-cover rounded-xl' src={data.imageUrl[0]} alt={data.name} />
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl shadow-sm p-6 relative w-full lg:w-[50%]">
                        <div className="absolute top-4 right-4 flex gap-2 z-10 max-lg:static max-lg:mb-4 max-lg:justify-end max-lg:w-full">
                            <button
                                onClick={handleWishClick}
                                className="w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center"
                            >
                                {isWished ? (
                                    <GoHeartFill className="w-5 h-5" />
                                ) : (
                                    <GoHeart className="w-5 h-5" />
                                )}
                            </button>
                            <button
                                onClick={() => setIsShareModalOpen(true)}
                                className="w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center"
                            >
                                <Share2 className="w-5 h-5" />
                            </button>
                        </div>

                        <h2 className="text-xl w-[83%] font-semibold text-gray-800 mb-1">{data.name}</h2>
                        <p className="text-sm text-gray-600 mb-1">
                            Ürün Kodu: <span className="font-semibold">{data.code || id}</span>
                        </p>

                        {data.discount && data.totalPrice ? (
                            <div className="text-2xl lg:block font-bold text-gray-900 mb-2 flex items-center gap-3">
                                <span className="text-sm text-gray-500 line-through">₺{data.price},00</span>
                                <span className="text-[#EA242a]">₺{data.totalPrice},00</span>
                            </div>
                        ) : (
                            <p className="text-2xl hidden lg:block font-bold text-gray-900 mb-2">₺{data.price},00</p>
                        )}

                        <p className="text-sm text-gray-600 mb-4">
                            <a href="#" className="text-cyan-500 font-medium hover:underline">
                                {data.subcategory?.name || "Seg"}
                            </a>
                        </p>

                        <div className="flex items-center justify-between text-sm text-gray-500 mb-4 border-t pt-3 flex-wrap gap-2">
                            <div className="flex items-center gap-1">
                                <Lock className="w-4 h-4" /> A101 Ekstra
                            </div>
                            <div className="flex items-center gap-1">
                                <Store className="w-4 h-4" /> Mağaza
                            </div>
                            <div className="flex items-center gap-1">
                                <Building2 className="w-4 h-4" /> A101 Kapıda
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 mt-4">
                            <button
                                onClick={handleBasketClick}
                                className="w-[50%] bg-[#00BAD3] hidden lg:block text-white py-3 rounded-full text-sm font-medium">
                                Sepete Ekle
                            </button>
                            <button className="flex w-[50%] items-center justify-center gap-2 border border-gray-300 text-gray-700 py-3 px-4 rounded-full text-sm font-medium ">
                                <MapPin className="w-4 h-4" />
                                Mağazada Bul
                            </button>
                        </div>
                    </div>
                    <div className="fixed block lg:hidden bottom-[70px] left-0 w-full bg-white border-t border-gray-200 px-4 py-4 z-50">
                        <div className="mx-auto flex items-center justify-between">
                            {data.discount && data.totalPrice ? (
                                <div className="flex flex-col items-start">
                                    <span className="text-sm text-gray-500 line-through">₺{data.price},00</span>
                                    <span className="text-[20px] font-bold text-[#EA242a]">₺{data.totalPrice},00</span>
                                </div>
                            ) : (
                                <div className="text-[20px] font-bold text-gray-900">₺{data.price},00</div>
                            )}
                            <button
                                onClick={handleBasketClick}
                                className="bg-[#00BAD3] w-[90px] text-white py-3 rounded-full text-sm font-medium text-center">
                                Sepete Ekle
                            </button>
                        </div>
                    </div>

                    {isShareModalOpen && data && (
                        <ShareModal
                            message={`Şu ürüne bak: ${data.name} - ${shareLink}`}
                            shareLink={shareLink}
                            onClose={() => setIsShareModalOpen(false)}
                        />
                    )}

                </div >
            </div>
        </div>
    )
}

export default DetailPage;
