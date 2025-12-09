import React, { useState, useContext, useMemo, useCallback} from 'react';
import propTypes from 'prop-types';
import AppContext from '../context/AppContext';



export const useCart = () => useContext(AppContext);

const Provider = ({children}) => {
    const [cartItems, setCartItems] = useState([]);

    const addToCart = useCallback((productToAdd) => {
        setCartItems((prevItems) => {
            const existingItem = prevItems.find(item => item.id === productToAdd.id);

            if (existingItem) {
                return prevItems.map(item => 
                    item.id === productToAdd.id ? {...item, quantity: item.quantity + 1} : item
                );
            
            } else {
            return [...prevItems, {...productToAdd, quantity: 1}]
            }
        });
    }, []);

    const totalQuantityInCart = useMemo(() => {
        return cartItems.reduce((total, item) => total + item.quantity, 0);
    }, [cartItems])

    const contextValue = useMemo(() =>({
        cartItems,
        addToCart,
        cartCount: totalQuantityInCart,
    }), [cartItems, addToCart, totalQuantityInCart]);

    return (
        <AppContext.Provider value={contextValue}>
           {children} 
        </AppContext.Provider>
    );
}

Provider.propTypes = {
    children: propTypes.node.isRequired,
};

export default Provider;