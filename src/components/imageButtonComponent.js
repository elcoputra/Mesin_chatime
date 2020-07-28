/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import {StyleSheet, Image, View, TouchableOpacity} from 'react-native';

import {secondaryColor} from '../config/theme';

export const ImageImportButtonComponent = (props) => {
  return (
    <View
      style={{
        backgroundColor: `${props.selected ? secondaryColor : 'white'}`,
        borderRadius: 25,
        margin: 5,
        padding: 5,
      }}>
      <TouchableOpacity onPress={props.onPress}>
        <Image
          source={props.import}
          style={{width: props.width, height: props.height}}
        />
      </TouchableOpacity>
    </View>
  );
};
export const ImageUriButtonComponent = (props) => {
  return (
    <View>
      <Image source={{uri: props.uri}} style={{width: 200, height: 200}} />
    </View>
  );
};

const styles = StyleSheet.create({});
