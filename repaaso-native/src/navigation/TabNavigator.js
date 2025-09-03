import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Platform, Text } from 'react-native';

import Home from '../screens/Home';
import ShowUser from '../screens/ShowUser';
import AddUser from '../screens/AddUser';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#3B82F6',
        tabBarInactiveTintColor: '#94A3B8',
        tabBarStyle: { 
          backgroundColor: '#FFFFFF', 
          height: Platform.OS === 'ios' ? 85 : 65,
          borderTopWidth: 1,
          borderTopColor: '#E2E8F0',
          shadowColor: '#1E293B',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
          elevation: 10,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          marginBottom: Platform.OS === 'ios' ? 0 : 5,
        },
        tabBarIcon: ({ focused, color, size }) => {
          let emoji;
          if (route.name === 'Home') {
            emoji = '🚀';
          } else if (route.name === 'ShowUser') {
            emoji = '👨‍💼';
          } else if (route.name === 'AddUser') {
            emoji = '✨';
          }
          return (
            <Text style={{ 
              fontSize: focused ? 24 : 20,
              opacity: focused ? 1 : 0.7,
              transform: [{ scale: focused ? 1.1 : 1 }]
            }}>
              {emoji}
            </Text>
          );
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={Home}
        options={{ title: 'Dashboard' }}
      />
      <Tab.Screen
        name="ShowUser"
        component={ShowUser}
        options={{ title: 'Perfiles' }}
      />
      <Tab.Screen
        name="AddUser"
        component={AddUser}
        options={{ title: 'Crear' }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;