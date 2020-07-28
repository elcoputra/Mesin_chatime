import React from 'react';
import {Text} from 'react-native-elements';

import {headerTextStyle} from '../config/theme';

const headerText = (props) => {
  return <Text {...headerTextStyle}>{props.text}</Text>;
};

export default headerText;
