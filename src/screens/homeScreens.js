import React from 'react';
import {View, TouchableOpacity, FlatList, Text} from 'react-native';
import {Icon} from 'react-native-elements';

// Appolo
import {useQuery, useMutation, NetworkStatus} from '@apollo/client';
import {Drink} from '../graphql/query';
import {DeleteDrink} from '../graphql/mutation';
// component
import Header from '../components/headerComponent';
import HeaderText from '../components/headerText';
import {InputSearchComponent} from '../components/inputComponents';
import CardComponent from '../components/cardComponent';
import {ButtonPrimary} from '../components/buttonComponents';

// style
import {themeNative} from '../config/theme';

const HomeScreens = (props) => {
  const {data, loading, error, refetch, networkStatus} = useQuery(Drink, {
    pollInterval: 500,
    notifyOnNetworkStatusChange: true,
  });
  const [deleteDrink] = useMutation(DeleteDrink);

  const pressed = (dataFunction) => {
    deleteDrink({variables: {_id: dataFunction}});
    refetch();
  };

  return (
    <View>
      <View style={themeNative.containerContent}>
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
        <FlatList
          style={{marginHorizontal: 10}}
          showsVerticalScrollIndicator={false}
          horizontal={false}
          data={data && data.drinks ? data.drinks : null}
          renderItem={({item, index}) => {
            return (
              <CardComponent
                pressed={() => pressed(item._id)}
                name={item.name}
                topping={
                  item.toppingId && item.toppingId.name
                    ? item.toppingId.name
                    : 'ERROR'
                }
                liquid={
                  item.liquidId && item.liquidId.name
                    ? item.liquidId.name
                    : 'ERROR'
                }
                option={item.option}
                thumbnail={item.thumbnail}
              />
            );
          }}
        />
        <View style={{margin: 10}}>
          <ButtonPrimary
            title="Make New Drink"
            pressed={() => props.navigation.navigate('Add Drink')}
          />
        </View>
      </View>
    </View>
  );
};

export default HomeScreens;
