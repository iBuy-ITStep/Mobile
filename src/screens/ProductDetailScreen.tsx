import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, SafeAreaView, Dimensions, Alert, StatusBar, Platform } from 'react-native';
import { useCart } from '../context/CartContext';

const { width } = Dimensions.get('window');

export const ProductDetailScreen = ({ route, navigation }: any) => {
  const { item } = route.params;
  const { addToCart } = useCart();

  return (
  
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.headerNav}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
        >
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        <Image source={{ uri: item.image }} style={styles.image} />
        
        <View style={styles.infoContainer}>
          <Text style={styles.categoryTag}>Hot Deal</Text>
          <Text style={styles.name}>{item.name}</Text>
          
          <View style={styles.priceRow}>
            <Text style={styles.price}>{item.price}</Text>
            {item.oldPrice && <Text style={styles.oldPrice}>{item.oldPrice}</Text>}
          </View>

          <Text style={styles.descriptionTitle}>Description</Text>
          <Text style={styles.descriptionText}>
            This is a high-quality product available on iBuy. Get the best deals and fast global shipping. 
          </Text>
        </View>
      </ScrollView>

    
      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.addToCartBtn}
          onPress={() => {
            addToCart(item);
            Alert.alert('Success', 'Item added to cart!');
          }}
        >
          <Text style={styles.btnText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 
  },
  headerNav: {
    height: 50,
    justifyContent: 'center',
    backgroundColor: '#fff',
    zIndex: 100,
  },
  backButton: { 
    paddingHorizontal: 15,
    paddingVertical: 5,
  },
  backText: { 
    fontSize: 18, 
    color: '#f39c12', 
    fontWeight: 'bold' 
  },
  image: { width: width, height: 300, resizeMode: 'contain' },
  infoContainer: { padding: 20 },
  categoryTag: { color: '#f39c12', fontWeight: 'bold', marginBottom: 5 },
  name: { fontSize: 22, fontWeight: 'bold', color: '#333' },
  priceRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 10 },
  price: { fontSize: 24, fontWeight: 'bold', color: '#000', marginRight: 10 },
  oldPrice: { fontSize: 16, color: '#999', textDecorationLine: 'line-through' },
  descriptionTitle: { fontSize: 18, fontWeight: 'bold', marginTop: 20, marginBottom: 10 },
  descriptionText: { fontSize: 15, color: '#666', lineHeight: 22 },
  footer: { 
    padding: 20, 
    borderTopWidth: 1, 
    borderColor: '#eee',
    backgroundColor: '#fff'
  },
  addToCartBtn: { backgroundColor: '#f39c12', padding: 15, borderRadius: 10, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});