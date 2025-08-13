import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, SPACING, FONT_SIZES } from '../constants/theme';

import HomeScreen from '../screens/HomeScreen';
import TradeScreen from '../screens/TradeScreen';
import MarketScreen from '../screens/MarketScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import WalletScreen from '../screens/WalletScreen';

const Tab = createBottomTabNavigator();

function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        initialRouteName="Market" 
        screenOptions={({ route }) => ({
          headerShown: false, 
          tabBarActiveTintColor: COLORS.primary,
          tabBarInactiveTintColor: COLORS.textSecondary,
          tabBarStyle: {
            backgroundColor: COLORS.surface,
            height: 80,
            paddingBottom: 10,
            paddingTop: 10,
            borderTopWidth: 0,
            elevation: 10,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.1,
            shadowRadius: 5,
          },
          tabBarLabelStyle: {
            fontSize: FONT_SIZES.small,
            marginBottom: 5,
          },
          tabBarIcon: ({ color, size }) => {
            let iconName;
            if (route.name === 'Home') {
              iconName = 'home';
            } else if (route.name === 'Trade') {
              iconName = 'swap-horizontal';
            } else if (route.name === 'Market') {
              iconName = 'chart-line';
            } else if (route.name === 'Favorites') {
              iconName = 'star';
            } else if (route.name === 'Wallet') {
              iconName = 'wallet';
            }
            return <Icon name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Home' }} />
        <Tab.Screen name="Trade" component={TradeScreen} options={{ title: 'Trade' }} />
        <Tab.Screen name="Market" component={MarketScreen} options={{ title: 'Market' }} />
        <Tab.Screen name="Favorites" component={FavoritesScreen} options={{ title: 'Favorites' }} />
        <Tab.Screen name="Wallet" component={WalletScreen} options={{ title: 'Wallet' }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  screenText: {
    fontSize: FONT_SIZES.xl,
    color: COLORS.textPrimary,
  },
});

export default AppNavigator;