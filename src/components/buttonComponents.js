import React from 'react';
import {View} from 'react-native';
import {Button} from 'react-native-elements';

// theme
import {buttonPrimary, buttonSecondary, circleButton} from '../config/theme';

export const ButtonPrimary = (props) => {
  return (
    <Button
      onPress={props.pressed}
      title={props.title}
      {...buttonPrimary}
      disabled={props.disabled}
    />
  );
};

export const ButtonSecondary = (props) => {
  return (
    <Button onPress={props.pressed} title={props.title} {...buttonSecondary} />
  );
};

export const CircleButton = (props) => {
  return (
    <View style={{position: 'absolute', top: 0, right: 0}}>
      <Button onPress={props.pressed} title={props.title} {...circleButton} />
    </View>
  );
};
