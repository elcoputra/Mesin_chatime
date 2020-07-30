/* eslint-disable react/self-closing-comp */
/* eslint-disable react-native/no-inline-styles */
import React, {useState, useEffect} from 'react';
import {View, Text, TouchableOpacity, ScrollView} from 'react-native';
import {Icon} from 'react-native-elements';

// component
import Header from '../components/headerComponent';
import {RegularInputComponent} from '../components/inputComponents';
import AsyncStorage from '@react-native-community/async-storage';
import {ButtonPrimary} from '../components/buttonComponents';

// style
import {themeNative} from '../config/theme';

const SettingsScreens = (props) => {
  const [data, setData] = useState({});

  const handleInput = (text) => {
    try {
      setData({...data, appName: text});
    } catch (error) {}
  };
  const handelColor = (colorPrimary) => {
    try {
      setData({...data, colorPrimary: colorPrimary});
    } catch (error) {}
  };

  const handleSubmit = () => {
    if (data.appName !== null) {
      AsyncStorage.setItem('@appName', data.appName);
    }

    if (data.colorPrimary !== null) {
      AsyncStorage.setItem('@colorPrimary', data.colorPrimary);
    }
  };

  return (
    <View style={themeNative.containerContent}>
      <Header
        childHeader={true}
        leftComponent={
          <TouchableOpacity onPress={() => props.navigation.pop()}>
            <Icon name="arrow-back" type="ionicons" color="white" />
          </TouchableOpacity>
        }
      />
      <View style={{padding: 10}}>
        <RegularInputComponent
          onChangeText={(text) => handleInput(text)}
          value={data.appName}
          label="AppName"
        />
        <Text style={{color: 'white', fontSize: 18}}>Chose Primary Color</Text>
        <View
          style={{
            flexDirection: 'row',
            position: 'relative',
            marginLeft: 10,
          }}>
          <ScrollView horizontal={true}>
            <TouchableOpacity onPress={() => handelColor('red')}>
              <View
                style={{
                  height: 80,
                  width: 80,
                  backgroundColor: 'red',
                  margin: 10,
                  borderRadius: 25,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                {data.colorPrimary === 'red' ? (
                  <Text style={{color: 'white'}}>SELECTED</Text>
                ) : null}
              </View>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handelColor('green')}>
              <View
                style={{
                  height: 80,
                  width: 80,
                  backgroundColor: 'green',
                  margin: 10,
                  borderRadius: 25,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                {data.colorPrimary === 'green' ? (
                  <Text style={{color: 'white'}}>SELECTED</Text>
                ) : null}
              </View>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => handelColor('blue')}>
              <View
                style={{
                  height: 80,
                  width: 80,
                  backgroundColor: 'blue',
                  margin: 10,
                  borderRadius: 25,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                {data.colorPrimary === 'blue' ? (
                  <Text style={{color: 'white'}}>SELECTED</Text>
                ) : null}
              </View>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => handelColor('#222831')}>
              <View
                style={{
                  height: 80,
                  width: 80,
                  backgroundColor: '#222831',
                  margin: 10,
                  borderRadius: 25,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                {data.colorPrimary === '#222831' ? (
                  <Text style={{color: 'white'}}>SELECTED</Text>
                ) : null}
              </View>
            </TouchableOpacity>
          </ScrollView>
        </View>
        <ButtonPrimary pressed={handleSubmit} title="Save" />
      </View>
    </View>
  );
};

export default SettingsScreens;
