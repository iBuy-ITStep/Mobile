import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, SafeAreaView, Platform, StatusBar, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const CATEGORIES = [
  { 
    id: '1', 
    name: "Electronics", 
    apiName: "electronics", 
    img: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=500', 
    color: '#F3E5F5' 
  },
  { 
    id: '2', 
    name: "Jewelery", 
    apiName: "jewelery", 
    img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=500', 
    color: '#FFF3E0' 
  },
  { 
    id: '3', 
    name: "Men's Clothing", 
    apiName: "men's clothing", 
    img: 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?q=80&w=500', 
    color: '#FCE4EC'
  },
  { 
    id: '4', 
    name: "Women's Clothing", 
    apiName: "women's clothing", 
    img: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=500', 
    color: '#E8F5E9' 
  },
];

export const CategoriesScreen = ({ navigation }: any) => {

  const renderCategory = ({ item }: any) => (
    <TouchableOpacity 
      style={[styles.card, { backgroundColor: item.color }]}
      activeOpacity={0.8}
      onPress={() => navigation.navigate('CategoryProducts', { 
        categoryName: item.apiName 
      })}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.img }} style={styles.image} />
      </View>
      <Text style={styles.catName}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>All Categories</Text>
      </View>

      <FlatList
        data={CATEGORIES}
        renderItem={renderCategory}
        keyExtractor={item => item.id}
        numColumns={2} 
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 
  },
  header: { 
    paddingHorizontal: 20, 
    paddingVertical: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0'
  },
  headerTitle: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    color: '#000' 
  },
  listContent: { 
    padding: 10 
  },
  row: { 
    justifyContent: 'space-between' 
  },
  card: { 
    width: (width / 2) - 20, 
    height: 200, 
    borderRadius: 20, 
    marginBottom: 15, 
    padding: 15,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  imageContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#fff',
    overflow: 'hidden',
    marginBottom: 15,
    elevation: 2,
  },
  image: { 
    width: '100%', 
    height: '100%', 
    resizeMode: 'cover' 
  },
  catName: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: '#333',
    textAlign: 'center'
  }
});