import React, { useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, SafeAreaView, Platform, StatusBar } from 'react-native';
import { useCart } from '../context/CartContext';

export const FavoriteScreen = () => {
  const { favorites, toggleFavorite, addToCart } = useCart();


  useEffect(() => {
    console.log("=== The list of favorites has been updated ===");
    console.log("Quantity:", favorites.length);
    console.log("Products:", JSON.stringify(favorites, null, 2));
  }, [favorites]);

  const renderItem = ({ item }: any) => {
  
    const displayName = item.name || item.title || "Untitled";
    const displayImage = item.image || item.img || 'https://picsum.photos/200';

    return (
      <View style={styles.card}>
        <Image source={{ uri: displayImage }} style={styles.image} />
        
        <View style={styles.info}>
          <Text style={styles.name} numberOfLines={1}>{displayName}</Text>
          <Text style={styles.price}>{item.price}</Text>
          
          <TouchableOpacity style={styles.addBtn} onPress={() => addToCart(item)}>
            <Text style={styles.addBtnText}>To Cart</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={() => toggleFavorite(item)} style={styles.heartBtn}>
          <Text style={styles.heartIcon}>❤️</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Favorites ({favorites.length})</Text>
      </View>

      {favorites.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🤍</Text>
          <Text style={styles.emptyText}>There's nothing here yet</Text>
          <Text style={styles.emptySubText}>Click the heart icon on the home page</Text>
        </View>
      ) : (
        <FlatList
          data={favorites}
          renderItem={renderItem}
          keyExtractor={(item, index) => item.id ? item.id.toString() : index.toString()}
          extraData={favorites}
          contentContainerStyle={{ padding: 15 }}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F8F9FA',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 
  },
  header: { 
    padding: 20, 
    backgroundColor: '#fff', 
    borderBottomWidth: 1, 
    borderBottomColor: '#eee',
    alignItems: 'center'
  },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#333' },
  card: { 
    flexDirection: 'row', 
    backgroundColor: '#fff', 
    marginBottom: 15, 
    borderRadius: 12, 
    padding: 12, 
    elevation: 2, 
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    alignItems: 'center' 
  },
  image: { width: 70, height: 70, borderRadius: 10, backgroundColor: '#f5f5f5' },
  info: { flex: 1, marginLeft: 15 },
  name: { fontSize: 15, fontWeight: 'bold', color: '#333' },
  price: { fontSize: 14, color: '#f39c12', marginVertical: 4, fontWeight: 'bold' },
  addBtn: { 
    backgroundColor: '#f39c12', 
    paddingVertical: 6, 
    paddingHorizontal: 12, 
    borderRadius: 6, 
    alignSelf: 'flex-start',
    marginTop: 5
  },
  addBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 12 },
  heartBtn: { padding: 10 },
  heartIcon: { fontSize: 22 },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 40 },
  emptyIcon: { fontSize: 60, color: '#ccc' },
  emptyText: { fontSize: 18, fontWeight: 'bold', color: '#666', marginTop: 15 },
  emptySubText: { fontSize: 14, color: '#999', marginTop: 8, textAlign: 'center' }
});