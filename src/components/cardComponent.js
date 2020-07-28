/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import {View, Text, ActivityIndicator} from 'react-native';
import {Image} from 'react-native-elements';

import {themeNative, imgCard} from '../config/theme';

import {CircleButton} from './buttonComponents';

// img
import Icon1 from '../assets/img/cardImage/bubble-tea.png';
import {color} from 'react-native-reanimated';

const CardComponents = (props) => {
  return (
    <View style={themeNative.containerCard}>
      <CircleButton title="X" />
      <Image
        {...imgCard}
        source={Icon1}
        PlaceholderContent={<ActivityIndicator />}
      />
      <View style={themeNative.containerColumnCard}>
        <View
          style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Text style={{color: 'white', fontSize: 20, fontWeight: 'bold'}}>
            BOBA BOBA BOHAHA
          </Text>
        </View>
        <View
          style={{
            flex: 1,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          <View>
            <Text style={themeNative.textCardInfoDrink}>Liquid</Text>
          </View>
          <View>
            <Text style={themeNative.textCardInfoDrink}>Topping</Text>
          </View>
          <View>
            <Text style={themeNative.textCardInfoDrink}>Option</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default CardComponents;
