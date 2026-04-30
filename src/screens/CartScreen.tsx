import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, SafeAreaView, Platform, StatusBar } from 'react-native';
import { useCart } from '../context/CartContext';

interface CartItem {
  id: string;
  name: string;
  price: string;
  image: string;
  quantity: number;
}

export const CartScreen = () => {
  const { cartItems, removeFromCart, updateQuantity } = useCart();

  const totalPrice = cartItems.reduce((sum: number, item: CartItem) => {
    const priceValue = parseInt(item.price.replace(/[^0-9]/g, ''), 10) || 0;
    return sum + (priceValue * item.quantity);
  }, 0);

  
  const renderItem = ({ item }: { item: CartItem }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.price}>{item.price}</Text>
        
        <View style={styles.controls}>
          <TouchableOpacity 
            onPress={() => updateQuantity(item.id, -1)} 
            style={styles.qtyBtn}
            disabled={item.quantity <= 1} 
          >
            <Text style={[styles.qtyText, item.quantity <= 1 && { color: '#ccc' }]}>-</Text>
          </TouchableOpacity>
          <Text style={styles.quantity}>{item.quantity}</Text>
          <TouchableOpacity onPress={() => updateQuantity(item.id, 1)} style={styles.qtyBtn}>
            <Text style={styles.qtyText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity onPress={() => removeFromCart(item.id)} style={styles.deleteBtn}>
        <Text style={styles.deleteLabel}>Delete</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>My Cart ({cartItems.length})</Text>
      
      {cartItems.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>Cart is empty 🛒</Text>
        </View>
      ) : (
        <>
          <FlatList
            data={cartItems}
            renderItem={renderItem}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={{ padding: 10 }}
          />
          <View style={styles.footer}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total:</Text>
              <Text style={styles.totalValue}>{totalPrice.toLocaleString()} ₴</Text>
            </View>
            <TouchableOpacity style={styles.checkoutBtn}>
              <Text style={styles.checkoutText}>Place an order</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f8f8f8',
  
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 
  },
  header: { fontSize: 22, fontWeight: 'bold', padding: 20, textAlign: 'center', backgroundColor: '#fff' },
  card: { 
    flexDirection: 'row', 
    backgroundColor: '#fff', 
    marginBottom: 10, 
    borderRadius: 12, 
    padding: 12, 
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2 
  },
  image: { width: 70, height: 70, borderRadius: 8, resizeMode: 'contain' },
  info: { flex: 1, marginLeft: 12 },
  name: { fontSize: 15, fontWeight: '600', color: '#333' },
  price: { fontSize: 16, fontWeight: 'bold', color: '#000', marginTop: 2 },
  controls: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  qtyBtn: { width: 28, height: 28, backgroundColor: '#f0f0f0', borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  qtyText: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  quantity: { marginHorizontal: 12, fontSize: 15, fontWeight: 'bold' },
  deleteBtn: { padding: 10 },
  deleteLabel: { color: 'red', fontSize: 12, fontWeight: '500' },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 18, color: '#999' },
  footer: { backgroundColor: '#fff', padding: 20, borderTopWidth: 1, borderColor: '#eee' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  totalLabel: { fontSize: 18, color: '#666' },
  totalValue: { fontSize: 22, fontWeight: 'bold', color: '#000' },
  checkoutBtn: { backgroundColor: '#f39c12', padding: 15, borderRadius: 10, alignItems: 'center' },
  checkoutText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});
