import { useContext, useState } from 'react';
import { RiDeleteBin5Fill } from 'react-icons/ri';
import { GoHeart, GoHeartFill } from 'react-icons/go';
import { BASKET } from '../../context/BasketContext';
import { WISHLIST } from '../../context/WishContext';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

const Basket = () => {
    const { basket, removeFromCart, increment, decrement, clearCart } = useContext(BASKET);
    const { addToWishList, wish, deleteWish } = useContext(WISHLIST);
    const [showModal, setShowModal] = useState(false);

    const calculateTotal = () => {
        return basket.reduce((total, item) => total + item.price * item.quantity, 0);
    };

    const calculateOriginalTotal = () => {
        return basket.reduce((total, item) => {
            if (item.discount && item.totalPrice) {
                return total + (item.totalPrice + item.discount) * item.quantity;
            } else {
                return total + item.price * item.quantity;
            }
        }, 0);
    };

    const calculateDiscountTotal = () => {
        return calculateOriginalTotal() - calculateTotal();
    };

    const handleWishClick = (item, e) => {
        e.stopPropagation();
        e.preventDefault();

        const isWished = wish.some(w => w.id === item.id);

        if (isWished) {
            deleteWish(item.id);
            toast.info('Favorilerden silindi!', { autoClose: 1500 });
        } else {
            addToWishList(item);
            toast.success('Favorilere eklendi!', { autoClose: 1500 });
        }
    };

    return (
        <div className="p-2 container mx-auto min-h-[100vh] pb-[120px] ">
            {/* Səbət Məhsulları */}
            <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
                <h2 className="text-xl font-semibold text-[#1ABED5]">Sepet ({basket.length})</h2>
                {basket.length > 0 && (
                    <button
                        onClick={clearCart}
                        className="bg-[#1ABED5] text-white px-3 py-1 rounded-lg hover:bg-blue-600 transition text-[12px]"
                    >
                        Hepsini sil
                    </button>
                )}
            </div>

            {basket.length === 0 ? (
                <p className="text-gray-500 text-[12px]">Sepet boş.</p>
            ) : (
                <div className="flex flex-col-reverse gap-4">
                    {basket.map((item) => {
                        const isWished = wish.some(w => w.id === item.id);

                        return (
                            <Link
                                to={`/detail/${item.id}`}
                                key={item.id}
                                className="relative flex items-center rounded-xl px-2 shadow-md border border-gray-300 bg-white hover:shadow-lg duration-300"
                            >
                                <img
                                    src={item.imageUrl}
                                    alt={item.name}
                                    className="w-[30%] sm:w-[20%] h-[110px] object-contain rounded-lg"
                                />
                                <div className="flex-1 flex flex-col justify-between ml-4 h-full">
                                    <div>
                                        <h3
                                            className="text-[10px] sm:text-[12px] font-semibold mb-1 truncate max-w-[100px] sm:max-w-[250px]"
                                            title={item.name}
                                        >
                                            {item.name}
                                        </h3>

                                        {item.discount && item.totalPrice ? (
                                            <div className='flex flex-col'>
                                                <span className='text-[10px] text-gray-400 line-through'>₺ {item.totalPrice + item.discount},00</span>
                                                <span className="text-[#1ABED5] font-bold text-[10px] sm:text-[12px] mb-2">
                                                    ₺ {item.totalPrice},00
                                                </span>
                                            </div>
                                        ) : (
                                            <span className="text-[#1ABED5] font-bold text-[10px] sm:text-[12px] mb-2">
                                                ₺ {item.price},00
                                            </span>
                                        )}
                                    </div>

                                    <div className="flex justify-between items-center mt-auto">
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={(e) => {
                                                    e.preventDefault()
                                                    decrement(item.id)}
                                                }
                                                className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full hover:bg-gray-200 transition text-[12px]"
                                            >
                                                −
                                            </button>
                                            <span className="text-[12px] font-semibold">{item.quantity}</span>
                                            <button
                                                onClick={(e) => {
                                                    e.preventDefault()
                                                    increment(item.id)}
                                                }
                                                className="bg-[#1ABED5] text-white px-2 py-1 rounded-full hover:bg-[#0e95b5] transition text-[12px]"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-1 ml-4">
                                    <button
                                        onClick={(e) => {
                                            e.preventDefault()
                                            handleWishClick(item, e)}
                                        }
                                        className="border border-[#00bad3] text-[#00bad3] p-1 rounded-full hover:bg-[#00bad3] hover:text-white transition cursor-pointer"
                                        title={isWished ? 'Favorilerden Sil' : 'Favorilere Ekle'}
                                    >
                                        {isWished ? (
                                            <GoHeartFill className="w-4 h-4" />
                                        ) : (
                                            <GoHeart className="w-4 h-4" />
                                        )}
                                    </button>
                                    <button
                                        onClick={(e) => {
                                            e.preventDefault()
                                            removeFromCart(item.id)}
                                        }
                                        className="border border-red-500 text-red-600 p-1 rounded-full hover:bg-red-600 hover:text-white transition"
                                        title="Sepetten Kaldır"
                                    >
                                        <RiDeleteBin5Fill className="w-4 h-4" />
                                    </button>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            )}

            {/* Sabit Alt Bar */}
            {basket.length > 0 && (
                <div className="fixed lg:bottom-0 bottom-[75px] left-0 w-full bg-white shadow-lg p-4 flex justify-between items-center border-t border-gray-300 z-50">
                    <div className='container mx-auto flex justify-between items-center'>
                        <h3
                            className="text-[12px] sm:text-[14px] font-semibold flex items-center gap-2 cursor-pointer"
                            onClick={() => setShowModal(!showModal)}
                        >
                            <span>Toplam Tutar: </span>
                            <span className="text-[16px] sm:text-[18px] font-bold text-[#1ABED5]">₺ {calculateTotal()},00</span>
                        </h3>
                        <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition text-[12px] sm:text-[14px]">
                            Sepeti Onayla
                        </button>
                    </div>
                </div>
            )}

            {/* Modal */}
            {showModal && (
                <div className="fixed lg:bottom-0 bottom-[60px] left-0 w-full bg-white rounded-t-2xl shadow-lg p-6 border-t border-gray-300 z-50 animate-slide-up" >
                    <div className="flex justify-between text-[14px] mb-2">
                        <span>Toplam Ürün Fiyatı:</span>
                        <span className="font-semibold">₺ {calculateOriginalTotal()},00</span>
                    </div>
                    <div className="flex justify-between text-[14px] mb-2">
                        <span>Toplam İndirim:</span>
                        <span className="font-semibold text-green-600">- ₺ {calculateDiscountTotal()},00</span>
                    </div>
                    <div className="flex justify-between text-[14px] mb-4">
                        <span>Ödenecek Tutar:</span>
                        <span className="font-bold text-[#1ABED5] text-[16px]">₺ {calculateTotal()},00</span>
                    </div>
                    <button
                        onClick={() => setShowModal(false)}
                        className="w-full bg-[#1ABED5] text-white py-2 rounded-lg hover:bg-[#0e95b5] transition"
                    >
                        Kapat
                    </button>
                </div>
            )}
        </div>
    );
};

export default Basket;
