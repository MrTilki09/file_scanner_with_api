import "./global.css"

import { NavigationContainer } from "@react-navigation/native";
import Login from "./app/auth/Login";
import Main from "./app/file_scanner/Main";
import { createDrawerNavigator } from '@react-navigation/drawer';
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Profile from "./app/Profile";
import AuthListener, { useAuth } from "./components/wrappers/AuthListener";



const Drawer = createDrawerNavigator();


function MainNavigation(){
  return (
      <Drawer.Navigator initialRouteName="Profile" screenOptions={{headerShown: true}}>
        <Drawer.Screen name="Profile" options={{title: "Profil"}} component={Profile} />
        <Drawer.Screen name="FileScanner" options={{title: "Dosya Tarayıcı"}} component={Main} />
      </Drawer.Navigator>
  )
}

function AuthNavigation(){
  return (
      <Drawer.Navigator initialRouteName="Home" screenOptions={{headerShown: false}}>
        <Drawer.Screen name="Home" options={{title: "Giriş Yap"}} component={Login} />
      </Drawer.Navigator>
  )
}


function AppNavigator(){
  const { isAuthenticated } = useAuth();

return(
  <NavigationContainer>
      {isAuthenticated ? <MainNavigation /> : <AuthNavigation />}
    </NavigationContainer>
)

}


export default function App() {



  return (
    <AuthListener>
      <AppNavigator />
    </AuthListener>
  );
}