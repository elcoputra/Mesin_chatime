/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import {View, Text, ActivityIndicator} from 'react-native';
import {Image} from 'react-native-elements';

import {themeNative, imgCard} from '../config/theme';

import {CircleButton} from './buttonComponents';

// img
import Icon1 from '../assets/img/cardImage/bubble-tea.png';
import {color} from 'react-native-reanimated';

import img1 from '../assets/img/cardImage/bubble-tea.png';
import img2 from '../assets/img/cardImage/tea.png';
import img3 from '../assets/img/cardImage/cup.png';
import img4 from '../assets/img/cardImage/bubble-tea-2.png';
import img5 from '../assets/img/cardImage/bubble-tea-3.png';
import img6 from '../assets/img/cardImage/coffee-cup.png';
import img7 from '../assets/img/cardImage/tea-cup.png';

const CardComponents = (props) => {
  return (
    <View style={themeNative.containerCard}>
      <CircleButton title="X" pressed={props.pressed} />
      <Image
        {...imgCard}
        source={
          props.thumbnail === 1
            ? img1
            : props.thumbnail === 2
            ? img2
            : props.thumbnail === 3
            ? img3
            : props.thumbnail === 4
            ? img4
            : props.thumbnail === 5
            ? img5
            : props.thumbnail === 6
            ? img6
            : props.thumbnail === 7
            ? img7
            : img1
        }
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
            {props.name}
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
            <Text style={themeNative.textCardInfoDrink}>{props.liquid}</Text>
          </View>
          <View>
            <Text style={themeNative.textCardInfoDrink}>{props.topping}</Text>
          </View>
          <View>
            <Text style={themeNative.textCardInfoDrink}>{props.option}</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default CardComponents;
