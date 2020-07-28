import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {Icon} from 'react-native-elements';

// component
import Header from '../components/headerComponent';
import HeaderText from '../components/headerText';
import {InputSearchComponent} from '../components/inputComponents';
import {ButtonPrimary} from '../components/buttonComponents';

// style
import {themeNative} from '../config/theme';

const SettingsScreens = (props) => {
  return (
    <View style={themeNative.containerContent}>
      <Header
        childHeader={true}
        leftComponent={
          <TouchableOpacity onPress={() => props.navigation.pop()}>
            <Icon name="arrow-back" type="ionicons" color="white" />
          </TouchableOpacity>
        }
        // centerComponent={<HeaderText text="Chatime" />}
        // rightComponent={}
      />
    </View>
  );
};

export default SettingsScreens;
