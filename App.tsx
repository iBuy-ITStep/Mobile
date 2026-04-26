import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import Provider from '@ant-design/react-native/lib/provider';
import { Text } from 'react-native';
import { CartProvider, useCart } from './src/context/CartContext';
import { HomeScreen } from './src/screens/HomeScreen';
import { CartScreen } from './src/screens/CartScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { CategoriesScreen } from './src/screens/CategoriesScreen';
import { ProductDetailScreen } from './src/screens/ProductDetailScreen';
import { CategoryProductsScreen } from './src/screens/CategoryProductsScreen';
import { FavoriteScreen } from './src/screens/FavoriteScreen';
import { LoginScreen } from './src/screens/LoginScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const TabNavigation = () => {
  const { cartItems } = useCart();

  return (
    <Tab.Navigator 
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#f39c12',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: { height: 70, paddingBottom: 10 },
        tabBarIcon: () => {
          let icon;
          if (route.name === 'Home') icon = '🏠';
          else if (route.name === 'Categories') icon = '🗂️';
          else if (route.name === 'Favorite') icon = '❤️';
          else if (route.name === 'Cart') icon = '🛒';
          else if (route.name === 'Profile') icon = '👤';
          return <Text style={{ fontSize: 24 }}>{icon}</Text>;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Categories" component={CategoriesScreen} />
      <Tab.Screen name="Favorite" component={FavoriteScreen} />
      <Tab.Screen 
        name="Cart" 
        component={CartScreen} 
        options={{ tabBarBadge: cartItems.length > 0 ? cartItems.length : undefined }} 
      />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};


export default function App() {
  return (
    <CartProvider>
      <Provider>
        <NavigationContainer>
          <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Login">
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="MainTabs" component={TabNavigation} />
            <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
            <Stack.Screen name="CategoryProducts" component={CategoryProductsScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </Provider>
    </CartProvider>
  );
}