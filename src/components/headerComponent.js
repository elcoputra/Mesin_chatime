import React, {useEffect, useState} from 'react';

import {Header} from 'react-native-elements';
import AsyncStorage from '@react-native-community/async-storage';

import {header, headerChild} from '../config/theme';

const HeaderComonent = (props) => {
  const [color, setcolor] = useState();
  useEffect(() => {
    getData();
  });
  const getData = async () => {
    try {
      const value = await AsyncStorage.getItem('@colorPrimary');
      if (value !== null) {
        setcolor(value);
      }
    } catch (e) {
      // error reading value
    }
  };

  return !props.childHeader ? (
    <Header
      {...header}
      containerStyle={{
        backgroundColor: `${color ? color : '#222831'}`,
        borderWidth: 0,
        borderBottomWidth: 0,
      }}
      leftComponent={props.leftComponent}
      centerComponent={props.centerComponent}
      rightComponent={props.rightComponent}
    />
  ) : (
    <Header
      {...headerChild}
      leftComponent={props.leftComponent}
      centerComponent={props.centerComponent}
      rightComponent={props.rightComponent}
    />
  );
};

export default HeaderComonent;
