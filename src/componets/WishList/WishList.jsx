import { useContext } from 'react';
import { RiDeleteBin5Fill, RiShoppingCart2Fill } from 'react-icons/ri';
import { WISHLIST } from '../../context/WishContext';
import { BASKET } from '../../context/BasketContext';
import { Link } from 'react-router-dom';
import { TfiFaceSad } from 'react-icons/tfi';
import { toast } from 'react-toastify';

const Wishlist = () => {
    const { wish, clearWishlist, deleteWish } = useContext(WISHLIST);
    const { addToCart, basket } = useContext(BASKET);

    const handleAddToCart = (e, item) => {
        e.preventDefault();

        addToCart(item); // Hər klikdə məhsulu əlavə et, əgər varsa count artırılacaq

        toast.success('Ürün sepete eklendi!', { autoClose: 1500 }); // Hər zaman bu toast çıxacaq
    };


    return (
        <div className="p-2 container mx-auto min-h-[100vh] pb-[120px]">
            <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
                <h2 className="text-xl font-semibold text-[#1ABED5]">Favoriler ({wish.length})</h2>
                {wish.length > 0 && (
                    <button
                        onClick={clearWishlist}
                        className="bg-[#1ABED5] text-white px-3 py-1 rounded-lg hover:bg-blue-600 transition text-[12px]"
                    >
                        Hepsini sil
                    </button>
                )}
            </div>

            {wish.length === 0 ? (
                <p className="text-gray-500 flex gap-1 items-center text-[14px]">
                    <span>Favorilerde heç bir şey yok</span>
                    <span><TfiFaceSad className="text-[18px]" /></span>
                </p>
            ) : (
                <div className="flex flex-col-reverse gap-4">
                    {wish.map((item) => (
                        <Link
                            to={`/detail/${item.id}`}
                            key={item.id}
                            className="relative flex items-center rounded-xl px-2 py-2 shadow-md border border-gray-300 bg-white hover:shadow-lg duration-300"
                        >
                            <img
                                src={item.imageUrl}
                                alt={item.name}
                                className="w-[30%] sm:w-[20%] h-[110px] object-contain rounded-lg"
                            />
                            <div className="flex-1 flex flex-col justify-between ml-4 h-full">
                                <div>
                                    <h3
                                        className="text-[12px] sm:text-[14px] font-semibold mb-1 truncate max-w-[100px] sm:max-w-[250px]"
                                        title={item.name}
                                    >
                                        {item.name}
                                    </h3>

                                    {item.discount && item.totalPrice ? (
                                        <div className='flex flex-col'>
                                            <span className='text-[10px] text-gray-400 line-through'>₺ {item.totalPrice + item.discount},00</span>
                                            <span className="text-[#1ABED5] font-bold text-[12px] sm:text-[14px] mb-2">
                                                ₺ {item.totalPrice},00
                                            </span>
                                        </div>
                                    ) : (
                                        <span className="text-[#1ABED5] font-bold text-[12px] sm:text-[14px] mb-2">
                                            ₺ {item.price},00
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="flex gap-2 ml-4">
                                <button
                                    onClick={(e) => {
                                        e.preventDefault()
                                        handleAddToCart(e, item)
                                    }
                                    }
                                    className="flex-1 bg-[#1ABED5] text-white p-1 rounded-full hover:bg-[#0e95b5] transition text-[14px] sm:text-[16px]"
                                >
                                    <RiShoppingCart2Fill className="w-4 h-4 mx-auto" />
                                </button>
                                <button
                                    onClick={(e) => {
                                        e.preventDefault()
                                        deleteWish(item.id)
                                    }
                                    }
                                    className="flex-1 border border-red-500 text-red-600 p-1 rounded-full hover:bg-red-600 hover:text-white transition text-[14px] sm:text-[16px]"
                                >
                                    <RiDeleteBin5Fill className="w-4 h-4 mx-auto" />
                                </button>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Wishlist;
