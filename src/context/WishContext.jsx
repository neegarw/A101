import { createContext, useState } from "react";

export const WISHLIST = createContext()

function WishContext({ children }) {
    let inithal = []
    try {
        const stored = localStorage.getItem('WishList');
        inithal = stored ? JSON.parse(stored) : [];
    } catch (error) {
        console.error("WishList parsing error:", error);
        inithal = [];
    }
    const [wish, setWish] = useState(inithal)

    function addToWishList(item) {
        const movcud = wish.find(w => w.id == item.id)
        if (!movcud) {
            const newWishList = [...wish, item]
            setWish(newWishList)
            localStorage.setItem('WishList', JSON.stringify(newWishList))
        }
    }
    function clearWishlist(){
        localStorage.removeItem('WishList')
        setWish([])
    }
    function deleteWish(id){
        const newWish = wish.filter(w => w.id !== id)
        setWish(newWish)
        localStorage.setItem('WishList', JSON.stringify(newWish))
    }
    return (
        <>
            <WISHLIST.Provider value={{ addToWishList, wish, clearWishlist, deleteWish }}>
                {children}
            </WISHLIST.Provider>
        </>
    )
}

export default WishContext