import React from 'react';
import {View, TouchableOpacity} from 'react-native';
import {Icon} from 'react-native-elements';

// component
import Header from '../components/headerComponent';
import HeaderText from '../components/headerText';
import {InputSearchComponent} from '../components/inputComponents';
import CardComponent from '../components/cardComponent';
import {ButtonPrimary} from '../components/buttonComponents';

// style
import {themeNative} from '../config/theme';

const HomeScreens = (props) => {
  return (
    <View>
      <Header
        leftComponent={<HeaderText text="Chatime" />}
        centerComponent={<InputSearchComponent placeholder="Search Drink" />}
        rightComponent={
          <TouchableOpacity
            onPress={() => props.navigation.navigate('Settings')}>
            <Icon name="setting" type="antdesign" color="white" />
          </TouchableOpacity>
        }
      />
      <View style={themeNative.containerContent}>
        <CardComponent />
        <ButtonPrimary
          title="Make New Drink"
          pressed={() => props.navigation.navigate('Add Drink')}
        />
      </View>
    </View>
  );
};

export default HomeScreens;
