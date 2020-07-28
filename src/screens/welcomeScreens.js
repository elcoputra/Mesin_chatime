/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import {View, StyleSheet} from 'react-native';
import {Text} from 'react-native-elements';

// style
import {themeNative} from '../config/theme';

// component
import {ButtonPrimary} from '../components/buttonComponents';
import {RegularInputComponent} from '../components/inputComponents';

const WelcomeScreens = () => {
  return (
    <View style={themeNative.containerContent}>
      <View style={{flex: 0.5, alignItems: 'center', justifyContent: 'center'}}>
        <Text h1>Chatime</Text>
      </View>
      <View
        style={{
          flex: 0.4,
          width: '100%',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <View style={{flex: 1, width: '80%'}}>
          <RegularInputComponent
            label="E-mail"
            keyboardType="email-address"
            placeholder="Insert your email"
          />
        </View>
        <View style={{flex: 1, width: '80%'}}>
          <RegularInputComponent
            label="Password"
            secureTextEntry={true}
            placeholder="Insert your password"
          />
        </View>
      </View>
      <View style={{flex: 0.1}}>
        <ButtonPrimary title="Login" />
      </View>
    </View>
  );
};

export default WelcomeScreens;
