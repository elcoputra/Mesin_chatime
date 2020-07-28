/* eslint-disable react-native/no-inline-styles */
/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow strict-local
 */

import React, {useState} from 'react';

import {View} from 'react-native';
// React Navigations
import {NavigationContainer} from '@react-navigation/native';
import 'react-native-gesture-handler';

// Development
import RootNavigations from './src/navigations/rootNavigations';
// Development

const App = () => {
  const [login, setLogin] = useState(true);
  return (
    <View
      style={{
        height: '100%',
        width: '100%',
      }}>
      <NavigationContainer>
        <RootNavigations isLogin={login} />
      </NavigationContainer>
    </View>
  );
};

export default App;
