import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CartContext = createContext<any>(null);

export const CartProvider = ({ children }: any) => {
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [favorites, setFavorites] = useState<any[]>([]);

  
  useEffect(() => {
    const loadData = async () => {
      try {
        const savedCart = await AsyncStorage.getItem('@cart_items');
        const savedFavs = await AsyncStorage.getItem('@favorites');
        if (savedCart) setCartItems(JSON.parse(savedCart));
        if (savedFavs) setFavorites(JSON.parse(savedFavs));
      } catch (e) {
        console.error("Failed to load data", e);
      }
    };
    loadData();
  }, []);

 
  useEffect(() => {
    AsyncStorage.setItem('@cart_items', JSON.stringify(cartItems));
  }, [cartItems]);

  
  useEffect(() => {
    AsyncStorage.setItem('@favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addToCart = (product: any) => {
    setCartItems((prev) => [...prev, product]);
  };

  const removeFromCart = (productId: any) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const toggleFavorite = (product: any) => {
    setFavorites((prev) => {
      const isFav = prev.find((item) => item.id === product.id);
      if (isFav) return prev.filter((item) => item.id !== product.id);
      return [...prev, product];
    });
  };

  const isFavorite = (productId: any) => {
    return favorites.some((item) => item.id.toString() === productId.toString());
  };

  return (
    <CartContext.Provider value={{ 
      cartItems, 
      favorites, 
      addToCart, 
      removeFromCart, 
      toggleFavorite, 
      isFavorite 
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);