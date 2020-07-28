import React from 'react';
import {View, Text} from 'react-native';

// component
import {ButtonPrimary, ButtonSecondary} from '../components/button';

const HomeScreens = () => {
  const pressed = (stat) => {
    if (stat) {
      stat = false;
    } else {
      stat = true;
    }
    console.log('clicked');
    console.log(stat);
    return stat;
  };
  return (
    <View>
      <ButtonPrimary title="1" pressed={pressed} />
      <ButtonSecondary title="2" pressed={pressed} />
    </View>
  );
};

export default HomeScreens;
