/* eslint-disable react-native/no-inline-styles */

import {View, StyleSheet} from 'react-native';
import {Text} from 'react-native-elements';
import React, {useEffect, useState} from 'react';

import {headerTextStyle} from '../config/theme';
import AsyncStorage from '@react-native-community/async-storage';
import Header from '../components/headerComponent';
// style
import {themeNative} from '../config/theme';

// component
import {ButtonPrimary} from '../components/buttonComponents';
import {RegularInputComponent} from '../components/inputComponents';

import {useLazyQuery, useMutation, NetworkStatus} from '@apollo/client';
import {LOGIN} from '../graphql/query';

const WelcomeScreens = (props) => {
  const [dataLogin, setDatalogin] = useState(0);
  const [inputVal, setInputVal] = useState({emailError: '', passError: ''});

  const [login, {loading, data, error}] = useLazyQuery(LOGIN);

  const [text, setText] = useState();
  useEffect(() => {
    getData();
  });
  const getData = async () => {
    try {
      const value = await AsyncStorage.getItem('@appName');
      if (value !== null) {
        setText(value);
      }
    } catch (e) {
      // error reading value
    }
  };

  const onChangeTextEmail = (text) => {
    let length = text.length;
    setDatalogin({...dataLogin, email: text});
    setInputVal({...inputVal, email: length});
    if (text.length <= 5) {
      setInputVal({...inputVal, emailError: 'Characters must be more than 6'});
    } else {
      setInputVal({...inputVal, emailError: ''});
    }
  };
  const onChangeTextPass = (text) => {
    let length = text.length;
    setDatalogin({...dataLogin, pass: text});
    setInputVal({...dataLogin, pass: length});
    if (text.length <= 3) {
      setInputVal({...inputVal, passError: 'Characters must be more than 4'});
    } else {
      setInputVal({...inputVal, passError: ''});
    }
  };

  const onSubmit = async () => {
    try {
      await login({variables: dataLogin});
    } catch (error) {}
  };

  return (
    <View style={themeNative.containerContent}>
      <View style={{flex: 0.5, alignItems: 'center', justifyContent: 'center'}}>
        <Text h1 style={{color: 'white'}}>
          {text ? text : 'welcome'}
        </Text>
      </View>
      <View
        style={{
          flex: 0.4,
          width: '100%',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        {error ? (
          <Text>Opps Something Wrong</Text>
        ) : data && data.login.token ? (
          props.navigation.navigate('Home')
        ) : null}
        <View style={{flex: 1, width: '80%'}}>
          <RegularInputComponent
            label="E-mail"
            onChangeText={(text) => onChangeTextEmail(text)}
            value={dataLogin.email}
            keyboardType="email-address"
            placeholder="Insert your email"
            errorMessage={inputVal.emailError}
          />
        </View>
        <View style={{flex: 1, width: '80%'}}>
          <RegularInputComponent
            label="Password"
            onChangeText={(text) => onChangeTextPass(text)}
            value={dataLogin.pass}
            secureTextEntry={true}
            placeholder="Insert your password"
            errorMessage={inputVal.passError}
          />
        </View>
      </View>
      <View style={{flex: 0.1, marginHorizontal: 10}}>
        <ButtonPrimary
          pressed={onSubmit}
          title={loading ? 'Loading...' : 'Login'}
        />
      </View>
    </View>
  );
};

export default WelcomeScreens;
