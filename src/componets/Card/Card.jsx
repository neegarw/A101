import { GoHeart, GoHeartFill } from "react-icons/go";
import { Link } from "react-router-dom";
import { WISHLIST } from "../../context/WishContext";
import { useContext } from "react";
import { toast } from "react-toastify";
import { BASKET } from "../../context/BasketContext";

function Card({ name, price, imageUrl, id, discount = null, totalPrice = null, size = 'medium' }) {
    const { addToWishList, wish, deleteWish } = useContext(WISHLIST);
    const { addToCart, basket, increment } = useContext(BASKET);
    const isWished = wish.some(item => item.id === Number(id));
    const isBasket = basket.some(item => item.id === Number(id));

    const handleWishClick = (e) => {
        e.preventDefault();
        if (isWished) {
            deleteWish(Number(id));
            toast.info('Favorilerden silindi!', { autoClose: 1500 });
        } else {
            addToWishList({
                id: Number(id),
                name,
                price,
                imageUrl,
                discount,
                totalPrice
            });
            toast.success('Favorilere eklendi!', { autoClose: 1500 });
        }
    };

    const handleBasketClick = (e) => {
        e.preventDefault();

        const isBasketItem = basket.find(item => item.id === Number(id));

        if (isBasketItem) {
            increment(Number(id));
            toast.success('Sepete eklendi!', { autoClose: 1500 });
        } else {
            addToCart({
                id: Number(id),
                name,
                price: discount && totalPrice ? totalPrice : price,
                imageUrl,
                discount,
                totalPrice
            });
            toast.success('Sepete eklendi!', { autoClose: 1500 });
        }
    };

    const sizeClasses = {
        small: 'max-w-[150px] h-[300px] sm:max-w-[180px] sm:h-[320px] md:max-w-[200px] md:h-[340px]',
        medium: 'max-w-[170px] h-[340px] sm:max-w-[200px] sm:h-[340px] md:max-w-[220px] md:h-[340px]',
        large: 'max-w-[180px] h-[340px] sm:max-w-[200px] sm:h-[360px] md:max-w-[220px] md:h-[380px]',
    };



    return (
        <Link to={'/detail/' + id} className={`relative my-1 flex flex-col items-center gap-4 p-2 rounded-[15px] border-1 border-gray-200 bg-white w-full ${sizeClasses[size]}`}>
            <button
                onClick={handleWishClick}
                className="group absolute top-3 right-3 text-[#00bad3] hover:text-[#00bad3] transition z-40 cursor-pointer"
            >
                {isWished ? (
                    <GoHeartFill className="w-5 h-5" />
                ) : (
                    <GoHeart className="w-5 h-5" />
                )}
            </button>

            <div className="relative h-[50%]">
                <img src={imageUrl} alt="Məhsul" className="w-full h-full object-cover rounded-xl" />
                {discount > 0 && totalPrice && (
                    <div className="absolute bottom-0 right-0 bg-[#EA232B] flex flex-col items-center font-extrabold px-2 rounded-[10px] text-white">
                        <span className="text-[12px]">% {discount}</span>
                        <span className="text-[10px]">İNDİRİM</span>
                    </div>
                )}
            </div>

            <div className="flex flex-col justify-between flex-1">
                <h3 className="text-[12px] text-gray-800 font-medium">{name}</h3>
                <div>
                    <div>
                        {discount && totalPrice ? (
                            <>
                                <p className="text-[12px] text-[#333] line-through">₺ {price}</p>
                                <p className="text-[#EA242a] font-bold ">₺ {totalPrice},00</p>
                            </>
                        ) : (
                            <p className="text-black font-bold ">₺ {price},00</p>
                        )}
                    </div>
                    <button
                        onClick={handleBasketClick}
                        className="mt-3 bg-[#00BAD3] text-white py-1 px-3 rounded-xl w-full text-[14px]">
                        Sepete at
                    </button>
                </div>
            </div>
        </Link>
    );
}

export default Card;
