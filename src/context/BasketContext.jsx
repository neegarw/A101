import { createContext, useState } from "react";

export const BASKET = createContext();

function BasketContext({ children }) {
    let initial = [];
    try {
        const stored = localStorage.getItem('Basket');
        initial = stored ? JSON.parse(stored) : [];
    } catch (error) {
        console.error("Basket parsing error:", error);
        initial = [];
    }

    const [basket, setBasket] = useState(initial);

    // ✅ Məhsul varsa quantity artır, yoxdursa əlavə et
    function addToCart(item) {
        const updatedBasket = basket.map(b =>
            b.id === item.id ? { ...b, quantity: b.quantity + 1 } : b
        );

        const isExist = basket.some(b => b.id === item.id);

        if (isExist) {
            setBasket(updatedBasket);
            localStorage.setItem('Basket', JSON.stringify(updatedBasket));
        } else {
            const newBasket = [...basket, { ...item, quantity: 1 }];
            setBasket(newBasket);
            localStorage.setItem('Basket', JSON.stringify(newBasket));
        }
    }

    function removeFromCart(id) {
        const updated = basket.filter(b => b.id !== id);
        setBasket(updated);
        localStorage.setItem('Basket', JSON.stringify(updated));
    }

    function clearCart() {
        localStorage.removeItem('Basket');
        setBasket([]);
    }

    function increment(id) {
        const updated = basket.map(b =>
            b.id === id ? { ...b, quantity: b.quantity + 1 } : b
        );
        setBasket(updated);
        localStorage.setItem('Basket', JSON.stringify(updated));
    }

    function decrement(id) {
        const updated = basket.map(b =>
            b.id === id ? { ...b, quantity: b.quantity > 1 ? b.quantity - 1 : 1 } : b
        );
        setBasket(updated);
        localStorage.setItem('Basket', JSON.stringify(updated));
    }

    return (
        <BASKET.Provider value={{ basket, addToCart, removeFromCart, clearCart, increment, decrement }}>
            {children}
        </BASKET.Provider>
    );
}

export default BasketContext;
