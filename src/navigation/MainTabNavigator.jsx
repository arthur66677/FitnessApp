import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import DashboardScreen from '../screens/DashboardScreen';
import MapScreen from '../screens/MapScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { colors } from '../constants/theme';
const Tab = createBottomTabNavigator();
export default function MainTabNavigator(){return <Tab.Navigator screenOptions={({route})=>({headerShown:false,tabBarActiveTintColor:colors.PRIMARY,tabBarInactiveTintColor:colors.TEXT_MUTED,tabBarStyle:{height:66,paddingTop:8,paddingBottom:8,borderTopColor:colors.BORDER,backgroundColor:'#fff'},tabBarLabelStyle:{fontSize:11,fontWeight:'600'},tabBarIcon:({color,size})=>{const icons={Home:'home-outline',Map:'location-outline',Profile:'person-outline'};return <Ionicons name={icons[route.name]} size={size} color={color}/>;}})}><Tab.Screen name="Home" component={DashboardScreen} options={{title:'Тренировки'}}/><Tab.Screen name="Map" component={MapScreen} options={{title:'Карта'}}/><Tab.Screen name="Profile" component={ProfileScreen} options={{title:'Профиль'}}/></Tab.Navigator>}
