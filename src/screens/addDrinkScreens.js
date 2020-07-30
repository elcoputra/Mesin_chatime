/* eslint-disable react-native/no-inline-styles */
import React, {useState} from 'react';
import {View, TouchableOpacity, ScrollView} from 'react-native';
import {Icon, Text, Image} from 'react-native-elements';
import {Picker} from '@react-native-community/picker';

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

import {useQuery, useMutation, NetworkStatus} from '@apollo/client';
import {liquidQuery, toppingQuery} from '../graphql/query';
import {CREATE_DRINK} from '../graphql/mutation';

// style
import {themeNative} from '../config/theme';

const AddDrinkScreens = (props) => {
  const [selected, setSelected] = useState(0);
  const [newDrink, setNewDrink] = useState({
    liquidId: '5f2020774b33694e199636e2',
    toppingId: '5f20202c4b33694e199636df',
    option: 'LESS_ICE',
  });
  const [inputError, setInputError] = useState({});
  const [createDrinks, {error: errorAdd}] = useMutation(CREATE_DRINK);
  const selectHandle = (number) => {
    setSelected(number);
    setNewDrink({...newDrink, thumbnail: number});
  };

  const onChangeText = (text) => {
    setNewDrink({...newDrink, name: text});
    if (text.length <= 5) {
      setInputError({...inputError, error: 'Nama tidak boleh kosong'});
    } else {
      setInputError({...inputError, error: ''});
    }
  };

  const saveData = async () => {
    try {
      console.log(newDrink);
      await createDrinks({
        variables: newDrink,
      });
      return console.log(errorAdd);
    } catch (error) {
      console.log(error);
    }
  };

  const {
    data: dataLiquid,
    loading: loadingLiquid,
    error: errorLiquid,
  } = useQuery(liquidQuery);
  const {
    data: dataTopping,
    loading: loadingTopping,
    error: errorTopping,
  } = useQuery(toppingQuery);
  return (
    <View style={themeNative.containerContent}>
      <Header
        childHeader={true}
        leftComponent={
          <TouchableOpacity onPress={() => props.navigation.pop()}>
            <Icon name="arrow-back" type="ionicons" color="white" />
          </TouchableOpacity>
        }
      />
      <View style={themeNative.containerContent}>
        <Text>{errorAdd && errorAdd.message ? errorAdd.message : null}</Text>
        <View
          style={{
            flex: 0.8,
            width: '100%',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <View style={{flex: 1, width: '100%'}}>
            <RegularInputComponent
              onChangeText={(text) => onChangeText(text)}
              value={newDrink.text}
              label="Drink name"
              keyboardType=""
              placeholder="Insert drink name"
              errorMessage={inputError.error}
            />
            <Text
              style={{
                color: 'white',
                fontWeight: 'bold',
                fontSize: 20,
                marginLeft: 10,
              }}>
              Select the drink icon
            </Text>
            <View
              style={{
                width: '100%',
                flexDirection: 'row',
                position: 'relative',
                marginLeft: 10,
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
            <View style={{margin: 20}}>
              <Text
                style={{
                  marginTop: 5,
                  marginBottom: 5,
                  color: 'white',
                  fontSize: 18,
                }}>
                Pilih Liquid
              </Text>
              {loadingLiquid || errorLiquid ? (
                <Text>Loading.... liquid</Text>
              ) : (
                <View
                  style={{
                    backgroundColor: 'white',
                    borderRadius: 25,
                    paddingLeft: 5,
                  }}>
                  <Picker
                    selectedValue={newDrink.liquidId}
                    style={{
                      height: 50,
                      width: '100%',
                    }}
                    onValueChange={(itemValue, itemIndex) =>
                      setNewDrink({...newDrink, liquidId: itemValue})
                    }>
                    {dataLiquid.liquids.map(({_id, name}) => {
                      return <Picker.Item label={name} value={_id} />;
                    })}
                  </Picker>
                </View>
              )}
              <Text
                style={{
                  marginTop: 5,
                  marginBottom: 5,
                  color: 'white',
                  fontSize: 18,
                }}>
                Pilih Topping
              </Text>
              {loadingTopping || errorTopping ? (
                <Text>Loading.... Topping</Text>
              ) : (
                <View
                  style={{
                    backgroundColor: 'white',
                    borderRadius: 25,
                    paddingLeft: 5,
                  }}>
                  <Picker
                    selectedValue={newDrink.toppingId}
                    style={{
                      height: 50,
                      width: '100%',
                    }}
                    onValueChange={(itemValue, itemIndex) =>
                      setNewDrink({...newDrink, toppingId: itemValue})
                    }>
                    {dataTopping.toppings.map(({_id, name}) => {
                      return <Picker.Item label={name} value={_id} />;
                    })}
                  </Picker>
                </View>
              )}
              <Text
                style={{
                  marginTop: 5,
                  marginBottom: 5,
                  color: 'white',
                  fontSize: 18,
                }}>
                Pilih Option
              </Text>
              <View
                style={{
                  backgroundColor: 'white',
                  borderRadius: 25,
                  paddingLeft: 5,
                }}>
                <Picker
                  selectedValue={newDrink.option}
                  style={{
                    height: 50,
                    width: '100%',
                  }}
                  onValueChange={(itemValue, itemIndex) =>
                    setNewDrink({...newDrink, option: itemValue})
                  }>
                  <Picker.Item label="Less Ice" value="LESS_ICE" />
                  <Picker.Item label="No Ice" value="NO_ICE" />
                  <Picker.Item label="No Sugar" value="NO_SUGAR" />
                </Picker>
              </View>
            </View>
          </View>
        </View>
        <View style={{flex: 0.2, padding: 20}}>
          <ButtonPrimary title="Save" pressed={saveData} />
        </View>
      </View>
    </View>
  );
};

export default AddDrinkScreens;
