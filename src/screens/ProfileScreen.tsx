import React from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity, ScrollView, SafeAreaView, Platform, StatusBar, Alert } from 'react-native';
import { useCart } from '../context/CartContext';

export const ProfileScreen = ({ navigation }: any) => {
  const { cartItems, favorites } = useCart();

  const stats = [
    { label: 'Orders', value: '12' },
    { label: 'Favorites', value: favorites.length.toString() },
    { label: 'Cart', value: cartItems.length.toString() },
  ];


  const handlePress = (title: string) => {
    Alert.alert(
      title,
      `The "${title}" section is currently under development. Stay tuned!`,
      [{ text: "OK" }]
    );
  };

  const menuItems = [
    { icon: '📦', title: 'My Orders', sub: 'Track your packages' },
    { icon: '💳', title: 'Payment Methods', sub: 'Visa, MasterCard, PayPal' },
    { icon: '📍', title: 'Shipping Address', sub: 'Home, Office' },
    { icon: '⚙️', title: 'Settings', sub: 'Privacy, Notifications' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView showsVerticalScrollIndicator={false}>
        
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <Image 
              source={{ uri: 'https://i.pinimg.com/736x/e0/78/01/e078016ea1b1c60f96864b3976e29c8f.jpg' }} 
              style={styles.avatar} 
            />
            <TouchableOpacity style={styles.editBadge} onPress={() => handlePress("Edit Profile")}>
              <Text style={{ fontSize: 12 }}>✏️</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.userName}>Blossom Powerpuff</Text>
          <Text style={styles.userEmail}>powerpuffgirl@gmail.com</Text>
        </View>

       
        <View style={styles.statsRow}>
          {stats.map((stat, index) => (
            <View key={index} style={styles.statBox}>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

      
        <View style={styles.menuSection}>
          {menuItems.map((item, index) => (
            <TouchableOpacity 
              key={index} 
              style={styles.menuItem}
              onPress={() => handlePress(item.title)}
            >
              <View style={styles.menuIconBox}>
                <Text style={{ fontSize: 20 }}>{item.icon}</Text>
              </View>
              <View style={styles.menuTextContent}>
                <Text style={styles.menuTitle}>{item.title}</Text>
                <Text style={styles.menuSub}>{item.sub}</Text>
              </View>
              <Text style={styles.arrow}>❯</Text>
            </TouchableOpacity>
          ))}
        </View>

      
        <TouchableOpacity 
          style={styles.logoutBtn}
          onPress={() => Alert.alert(
            "Log Out", 
            "Are you sure you want to log out?",
            [
              { text: "Cancel", style: "cancel" },
              { text: "Log Out", onPress: () => console.log("Logged out"), style: "destructive" }
            ]
          )}
        >
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

        <Text style={styles.version}>App Version 1.0.2 (Stable)</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F8F9FA',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 
  },
  profileHeader: { 
    alignItems: 'center', 
    paddingVertical: 30, 
    backgroundColor: '#fff',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  avatarContainer: { position: 'relative', marginBottom: 15 },
  avatar: { width: 120, height: 120, borderRadius: 60, borderWidth: 3, borderColor: '#f39c12' },
  editBadge: { 
    position: 'absolute', 
    bottom: 5, 
    right: 5, 
    backgroundColor: '#fff', 
    padding: 8, 
    borderRadius: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  userName: { fontSize: 24, fontWeight: 'bold', color: '#2C3E50' },
  userEmail: { fontSize: 14, color: '#7F8C8D', marginTop: 4 },
  statsRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-around', 
    paddingVertical: 25, 
    marginHorizontal: 25, 
    marginTop: -25,
    backgroundColor: '#fff',
    borderRadius: 20,
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  statBox: { alignItems: 'center' },
  statValue: { fontSize: 20, fontWeight: 'bold', color: '#333' },
  statLabel: { fontSize: 13, color: '#95A5A6', marginTop: 4 },
  menuSection: { marginTop: 25, paddingHorizontal: 20 },
  menuItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#fff', 
    padding: 18, 
    borderRadius: 18, 
    marginBottom: 12,
    elevation: 2 
  },
  menuIconBox: { 
    width: 45, 
    height: 45, 
    backgroundColor: '#FFF3E0', 
    borderRadius: 12, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  menuTextContent: { flex: 1, marginLeft: 15 },
  menuTitle: { fontSize: 16, fontWeight: '600', color: '#333' },
  menuSub: { fontSize: 12, color: '#999', marginTop: 2 },
  arrow: { fontSize: 16, color: '#D5DBDB' },
  logoutBtn: { 
    margin: 25, 
    padding: 18, 
    backgroundColor: '#FDEBD0', 
    borderRadius: 18, 
    alignItems: 'center' 
  },
  logoutText: { color: '#E67E22', fontWeight: 'bold', fontSize: 16 },
  version: { textAlign: 'center', color: '#BDC3C7', fontSize: 12, marginBottom: 40 }
});