// Cart functions using localStorage
export const getCart = () => {
    try {
        const cart = localStorage.getItem('cart');
        return cart ? JSON.parse(cart) : { items: [] };
    } catch (error) {
        console.error('Error reading cart:', error);
        return { items: [] };
    }
};

export const addToCart = (product, quantity = 1) => {
    try {
        const cart = getCart();
        const existingItem = cart.items.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.items.push({
                ...product,
                quantity
            });
        }

        localStorage.setItem('cart', JSON.stringify(cart));
        return { success: true, message: 'Product added to cart', cart };
    } catch (error) {
        console.error('Error adding to cart:', error);
        return { success: false, message: 'Failed to add to cart' };
    }
};

export const removeFromCart = (productId) => {
    try {
        const cart = getCart();
        cart.items = cart.items.filter(item => item.id !== productId);
        localStorage.setItem('cart', JSON.stringify(cart));
        return { success: true, message: 'Product removed from cart', cart };
    } catch (error) {
        console.error('Error removing from cart:', error);
        return { success: false, message: 'Failed to remove from cart' };
    }
};

export const updateCartQuantity = (productId, quantity) => {
    try {
        const cart = getCart();
        const item = cart.items.find(item => item.id === productId);

        if (item) {
            if (quantity <= 0) {
                cart.items = cart.items.filter(item => item.id !== productId);
            } else {
                item.quantity = quantity;
            }
        }

        localStorage.setItem('cart', JSON.stringify(cart));
        return { success: true, message: 'Cart updated', cart };
    } catch (error) {
        console.error('Error updating cart:', error);
        return { success: false, message: 'Failed to update cart' };
    }
};

export const clearCart = () => {
    try {
        const cart = { items: [] };
        localStorage.setItem('cart', JSON.stringify(cart));
        return { success: true, message: 'Cart cleared', cart };
    } catch (error) {
        console.error('Error clearing cart:', error);
        return { success: false, message: 'Failed to clear cart' };
    }
};
