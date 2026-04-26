import React, { useState, useEffect } from 'react';
import { StyleSheet, View, ScrollView, SafeAreaView, Image, Text, TouchableOpacity, TextInput, Dimensions, Platform, StatusBar,ActivityIndicator } from 'react-native';
import { NoticeBar, WingBlank } from '@ant-design/react-native';
import { useCart } from '../context/CartContext';

const { width } = Dimensions.get('window');

const CATEGORIES = [
  { id: '1', name: "Electronics", apiName: "electronics", img: 'https://picsum.photos/200/200?random=1' },
  { id: '2', name: "Jewelery", apiName: "jewelery", img: 'https://picsum.photos/200/200?random=2' },
  { id: '3', name: "Men's Clothing", apiName: "men's clothing", img: 'https://picsum.photos/200/200?random=3' },
  { id: '4', name: "Women's Clothing", apiName: "women's clothing", img: 'https://picsum.photos/200/200?random=4' },
];

export const HomeScreen = ({ navigation }: any) => {
  const { addToCart, cartItems, toggleFavorite, isFavorite } = useCart();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');


  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(json => {
        setProducts(json);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error API:", err);
        setLoading(false);
      });
  }, []);

  const filteredProducts = products.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

    
      <View style={styles.headerRow}>
        <Text style={styles.menuIcon}>☰</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity 
            style={styles.iconBadgeContainer} 
            onPress={() => navigation.navigate('Cart')}
          >
            <Text style={styles.headerIcon}>🛒</Text>
            {cartItems.length > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{cartItems.length}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

    
      <View style={styles.searchWrapper}>
        <View style={styles.searchBox}>
          <Text>🔍</Text>
          <TextInput 
            placeholder="Search global products..." 
            style={styles.searchInput} 
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <NoticeBar marqueeProps={{ loop: true }} style={styles.notice}>
           API Connected! Real-time products loaded from FakeStoreAPI.
        </NoticeBar>

        <Image source={{ uri: 'https://picsum.photos/800/400?random=20' }} style={styles.mainBanner} />

        <WingBlank size="lg">
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Top Categories</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Categories')}>
              <Text style={styles.viewAll}>View All ▸</Text>
            </TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll}>
            {CATEGORIES.map(cat => (
              <TouchableOpacity 
                key={cat.id} 
                style={styles.catItem}
                onPress={() => navigation.navigate('CategoryProducts', { 
                  categoryName: cat.apiName 
                })}
              >
                <View style={styles.catCircle}>
                  <Image source={{ uri: cat.img }} style={styles.catImg} />
                </View>
                <Text style={styles.catName} numberOfLines={1}>{cat.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Flash Sale (API Items)</Text>
            <TouchableOpacity><Text style={styles.viewAll}>View All ▸</Text></TouchableOpacity>
          </View>

          {loading ? (
            <ActivityIndicator size="large" color="#f39c12" style={{ marginTop: 20 }} />
          ) : (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.hotDealsScroll}>
              {filteredProducts.map((item) => (
                <TouchableOpacity 
                  key={item.id} 
                  style={styles.dealCard}
                  onPress={() => navigation.navigate('ProductDetail', { item })}
                >
                  <TouchableOpacity 
                    style={styles.favoriteBtn} 
                    onPress={() => toggleFavorite(item as any)}
                  >
                    <Text style={{ fontSize: 18 }}>
                      {isFavorite(item.id.toString()) ? '❤️' : '🤍'}
                    </Text>
                  </TouchableOpacity>

                  <View style={styles.discountBadge}>
                    <Text style={styles.discountText}>SALE</Text>
                  </View>
                  <Image source={{ uri: item.image }} style={styles.dealImage} />
                  <View style={styles.dealInfo}>
                    <Text style={styles.dealName} numberOfLines={2}>{item.title}</Text>
                    <Text style={styles.dealPrice}>{item.price} $</Text>
                    
                    <TouchableOpacity 
                      style={styles.cartBtn} 
                      onPress={() => addToCart(item as any)}
                    >
                      <Text style={styles.cartBtnText}>Add to Cart</Text>
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}
        </WingBlank>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 15, paddingVertical: 10, alignItems: 'center' },
  menuIcon: { fontSize: 24 },
  headerIcons: { flexDirection: 'row' },
  iconBadgeContainer: { marginLeft: 20 },
  headerIcon: { fontSize: 22 },
  badge: { position: 'absolute', top: -5, right: -5, backgroundColor: 'red', borderRadius: 10, width: 18, height: 18, justifyContent: 'center', alignItems: 'center' },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },
  searchWrapper: { paddingHorizontal: 15, marginBottom: 10 },
  searchBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f5f5f5', borderRadius: 25, paddingHorizontal: 15, height: 45, borderWidth: 1, borderColor: '#ddd' },
  searchInput: { flex: 1, marginLeft: 10 },
  notice: { backgroundColor: '#fffbe6' },
  mainBanner: { width: '100%', height: 180 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold' },
  viewAll: { color: '#666' },
  catScroll: { marginVertical: 15 },
  catItem: { alignItems: 'center', marginRight: 20, width: 75 },
  catCircle: { width: 70, height: 70, borderRadius: 35, backgroundColor: '#e1f5fe', overflow: 'hidden', justifyContent: 'center', alignItems: 'center' },
  catImg: { width: '100%', height: '100%', resizeMode: 'contain' },
  catName: { marginTop: 8, fontSize: 12, textAlign: 'center', width: '100%', color: '#333' },
  hotDealsScroll: { marginTop: 10, marginBottom: 20 },
  dealCard: { width: 160, backgroundColor: '#fff', borderRadius: 12, marginRight: 15, borderWidth: 1, borderColor: '#eee', overflow: 'hidden' },
  favoriteBtn: { position: 'absolute', top: 8, right: 8, zIndex: 99, backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: 15, width: 32, height: 32, justifyContent: 'center', alignItems: 'center', elevation: 5 },
  discountBadge: { position: 'absolute', top: 5, left: 5, backgroundColor: '#ff4d4f', paddingHorizontal: 6, borderRadius: 4, zIndex: 1 },
  discountText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },
  dealImage: { width: '100%', height: 120, resizeMode: 'contain', backgroundColor: '#fff' },
  dealInfo: { padding: 8 },
  dealName: { fontSize: 13, height: 35, color: '#333' },
  dealPrice: { fontSize: 15, fontWeight: 'bold', color: '#000', marginTop: 4 },
  cartBtn: { marginTop: 8, backgroundColor: '#f39c12', padding: 6, borderRadius: 6, alignItems: 'center' },
  cartBtnText: { color: '#fff', fontSize: 11, fontWeight: 'bold' }
});