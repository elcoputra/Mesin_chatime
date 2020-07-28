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
const RootNavigations = (props) => {
  return (
    <>
      <StatusBar
        barStyle="light-content"
        translucent={true}
        backgroundColor="transparent"
      />
      {!props.isLogin ? (
        <WelcomeScreens />
      ) : (
        <HomeStack.Navigator>
          <HomeStack.Screen
            options={{headerShown: false}}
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
      )}
    </>
  );
};

export default RootNavigations;
