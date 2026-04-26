import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity, ActivityIndicator, SafeAreaView, Platform, StatusBar } from 'react-native';
import { useCart } from '../context/CartContext';

interface Product {
  id: any; 
  title: string;
  price: number;
  image: string;
  category: string;
  description: string;
}

export const CategoryProductsScreen = ({ route, navigation }: any) => {
  const { categoryName } = route.params;
  const { addToCart, toggleFavorite, isFavorite } = useCart();
  
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const apiCategoryName = categoryName.toLowerCase();
    fetch(`https://fakestoreapi.com/products/category/${apiCategoryName}`)
      .then(res => res.json())
      .then(json => {
        setProducts(json);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error:", err);
        setLoading(false);
      });
  }, [categoryName]);

  const renderProduct = ({ item }: { item: Product }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.price}>{item.price} $</Text>
        <TouchableOpacity style={styles.addBtn} onPress={() => addToCart(item as any)}>
          <Text style={styles.addBtnText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.heart} onPress={() => toggleFavorite(item as any)}>
        <Text style={{ fontSize: 22 }}>
          {isFavorite(item.id.toString()) ? '❤️' : '🤍'}
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
    
      <StatusBar barStyle="dark-content" backgroundColor="#fff" translucent={false} />
      
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => navigation.goBack()} 
          style={styles.backBtn}
          hitSlop={{ top: 30, bottom: 30, left: 30, right: 30 }}
        >
          <Text style={styles.backArrow}>⬅</Text>
        </TouchableOpacity>
        
        <Text style={styles.headerTitle}>{categoryName}</Text>
        
        <View style={{ width: 40 }} /> 
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#f39c12" />
        </View>
      ) : (
        <FlatList
          data={products}
          renderItem={renderProduct}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={{ padding: 15 }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F8F9FA',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 
  },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    elevation: 4, 
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  backBtn: {
    padding: 10, 
    zIndex: 999,
  },
  backArrow: { 
    fontSize: 26, 
    color: '#f39c12',
    fontWeight: 'bold'
  },
  headerTitle: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    color: '#333' 
  },
  card: { 
    flexDirection: 'row', 
    padding: 15, 
    marginBottom: 15, 
    backgroundColor: '#fff', 
    borderRadius: 12, 
    elevation: 2,
    alignItems: 'center'
  },
  image: { width: 80, height: 80, resizeMode: 'contain' },
  info: { flex: 1, marginLeft: 15 },
  title: { fontSize: 14, fontWeight: '600' },
  price: { fontSize: 17, fontWeight: 'bold', color: '#f39c12', marginTop: 5 },
  addBtn: { backgroundColor: '#f39c12', padding: 8, borderRadius: 8, marginTop: 10, alignSelf: 'flex-start' },
  addBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 12 },
  heart: { padding: 5, alignSelf: 'flex-start' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});