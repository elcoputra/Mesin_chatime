import React from 'react';
import {Header} from 'react-native-elements';

import {header, headerChild} from '../config/theme';

const HeaderComonent = (props) => {
  return !props.childHeader ? (
    <Header
      {...header}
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
