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

import {StoreProvider, createStore} from 'easy-peasy';

// Development
import RootNavigations from './src/navigations/rootNavigations';
// Development

// apolo
import {AppRegistry} from 'react-native';
import {ApolloClient, InMemoryCache, ApolloProvider} from '@apollo/client';
import {client} from './src/config/clientHelper';

import model from './src/config/model';
const store = createStore(model);

const App = () => {
  const [login, setLogin] = useState(false);
  return (
    <StoreProvider store={store}>
      <View
        style={{
          height: '100%',
          width: '100%',
        }}>
        <ApolloProvider client={client}>
          <NavigationContainer>
            <RootNavigations isLogin={login} />
          </NavigationContainer>
        </ApolloProvider>
      </View>
    </StoreProvider>
  );
};

export default App;
