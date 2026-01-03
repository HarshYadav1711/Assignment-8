import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Platform } from 'react-native';
import BottomTabNavigator from './BottomTabNavigator';

const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: true,
        drawerActiveTintColor: '#007AFF',
        drawerInactiveTintColor: '#8E8E93',
        drawerStyle: {
          backgroundColor: '#fff',
        },
        // Use modern drawer implementation for better compatibility
        drawerType: Platform.OS === 'web' ? 'front' : 'slide',
        overlayColor: 'rgba(0, 0, 0, 0.5)',
      }}
    >
      <Drawer.Screen
        name="MainTabs"
        component={BottomTabNavigator}
        options={{
          title: 'Main',
          drawerLabel: 'Main',
        }}
      />
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;

