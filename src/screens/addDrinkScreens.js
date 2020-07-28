/* eslint-disable react-native/no-inline-styles */
import React, {useState} from 'react';
import {View, TouchableOpacity, ScrollView} from 'react-native';
import {Icon, Text, Image} from 'react-native-elements';

import img1 from '../assets/img/cardImage/bubble-tea.png';
import img2 from '../assets/img/cardImage/tea.png';
import img3 from '../assets/img/cardImage/cup.png';
import img4 from '../assets/img/cardImage/bubble-tea-2.png';
import img5 from '../assets/img/cardImage/bubble-tea-3.png';
import img6 from '../assets/img/cardImage/coffee-cup.png';
import img7 from '../assets/img/cardImage/tea-cup.png';

// component
import Header from '../components/headerComponent';
import {ButtonPrimary} from '../components/buttonComponents';
import {RegularInputComponent} from '../components/inputComponents';
import {ImageImportButtonComponent} from '../components/imageButtonComponent';

// style
import {themeNative} from '../config/theme';

const AddDrinkScreens = (props) => {
  const [selected, setSelected] = useState(0);
  const selectHandle = (number) => {
    setSelected(number);
  };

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
      <View style={themeNative.containerContent}>
        <View
          style={{
            flex: 0.8,
            width: '100%',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <View style={{flex: 1, width: '100%'}}>
            <RegularInputComponent
              label="Drink name"
              keyboardType="email-address"
              placeholder="Insert your email"
            />
            <Text style={{color: 'white', fontWeight: 'bold', fontSize: 20}}>
              Select the drink icon
            </Text>
            <View
              style={{
                width: '100%',
                flexDirection: 'row',
                position: 'relative',
              }}>
              <ScrollView horizontal={true}>
                <ImageImportButtonComponent
                  selected={selected === 1 ? true : false}
                  onPress={() => selectHandle(1)}
                  import={img1}
                  width={70}
                  height={70}
                />
                <ImageImportButtonComponent
                  selected={selected === 2 ? true : false}
                  onPress={() => selectHandle(2)}
                  import={img2}
                  width={70}
                  height={70}
                />
                <ImageImportButtonComponent
                  selected={selected === 3 ? true : false}
                  onPress={() => selectHandle(3)}
                  import={img3}
                  width={70}
                  height={70}
                />
                <ImageImportButtonComponent
                  selected={selected === 4 ? true : false}
                  onPress={() => selectHandle(4)}
                  import={img4}
                  width={70}
                  height={70}
                />
                <ImageImportButtonComponent
                  selected={selected === 5 ? true : false}
                  onPress={() => selectHandle(5)}
                  import={img5}
                  width={70}
                  height={70}
                />
                <ImageImportButtonComponent
                  selected={selected === 6 ? true : false}
                  onPress={() => selectHandle(6)}
                  import={img6}
                  width={70}
                  height={70}
                />
                <ImageImportButtonComponent
                  selected={selected === 7 ? true : false}
                  onPress={() => selectHandle(7)}
                  import={img7}
                  width={70}
                  height={70}
                />
              </ScrollView>
            </View>
          </View>
        </View>
        <View style={{flex: 0.2}}>
          <ButtonPrimary title="Save" />
        </View>
      </View>
    </View>
  );
};

export default AddDrinkScreens;
