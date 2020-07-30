import React, {useEffect, useState} from 'react';
import {Text} from 'react-native-elements';

import {headerTextStyle} from '../config/theme';
import AsyncStorage from '@react-native-community/async-storage';

const HeaderText = (props) => {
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

  return <Text {...headerTextStyle}>{text ? text : 'welcome'}</Text>;
};

export default HeaderText;
