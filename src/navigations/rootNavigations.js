import React from 'react';
import {StatusBar, View} from 'react-native';

// Screens
import WelcomeScreens from '../screens/welcomeScreens';
import HomeScreens from '../screens/homeScreens';
import SettingScreens from '../screens/settingsScreens';
import AddDrinkScreens from '../screens/addDrinkScreens';

// Navigations
import {createStackNavigator} from '@react-navigation/stack';

// Navigations type
const HomeStack = createStackNavigator();

import {useStore} from 'easy-peasy';

const RootNavigations = (props) => {
  const isLogin = useStore((state) => state.isLogin);
  return (
    <>
      <StatusBar
        barStyle="light-content"
        translucent={true}
        backgroundColor="transparent"
      />

      <HomeStack.Navigator>
        <HomeStack.Screen
          options={{headerShown: false}}
          name="WelcomeScreens"
          component={WelcomeScreens}
        />
        <HomeStack.Screen
          options={{headerShown: false, headerLeft: null}}
          name="Home"
          component={HomeScreens}
        />
        <HomeStack.Screen
          options={{headerShown: false}}
          name="Settings"
          component={SettingScreens}
        />
        <HomeStack.Screen
          options={{headerShown: false}}
          name="Add Drink"
          component={AddDrinkScreens}
        />
      </HomeStack.Navigator>
    </>
  );
};

export default RootNavigations;
