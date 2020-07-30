import React from 'react';
import {Input} from 'react-native-elements';

import {inputSearch, inputRegular} from '../config/theme';

export const InputSearchComponent = (props) => {
  return (
    <Input
      secureTextEntry={props.secureTextEntry}
      keyboardType={props.keyboardType}
      placeholder={props.placeholder}
      onChange={props.onChange}
      errorMessage={props.errorMessage}
      {...inputSearch}
    />
  );
};

export const RegularInputComponent = (props) => {
  return (
    <Input
      label={props.label}
      value={props.value}
      errorMessage={props.errorMessage}
      secureTextEntry={props.secureTextEntry}
      keyboardType={props.keyboardType}
      placeholder={props.placeholder}
      onChangeText={props.onChangeText}
      {...inputRegular}
    />
  );
};
