import {StyleSheet} from 'react-native';

export const primaryColor = '#222831';
export const secondaryColor = '#364F6B';
export const thridColor = '#00ADB5';
export const forthColor = '#393E46';
export const dangerColor = 'red';
export const appNameColor = '#EEEEEE';
export const appNameSize = 25;
export const contrastColor = '#EEEEEE';

export const themeNative = StyleSheet.create({
  containerContent: {
    width: '100%',
    height: '100%',
    padding: 10,
    backgroundColor: thridColor,
  },
  containerCard: {
    display: 'flex',
    position: 'relative',
    flexDirection: 'row',
    width: '100%',
    height: 100,
    backgroundColor: forthColor,
    marginTop: 10,
    marginBottom: 10,
    borderRadius: 25,
    shadowColor: '#000',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    shadowOffset: {
      width: 0,
      height: 12,
    },
    shadowOpacity: 0.58,
    shadowRadius: 5.0,
    elevation: 24,
  },
  containerColumnCard: {
    flex: 1,
    padding: 10,
  },
  textCardInfoDrink: {
    color: 'white',
  },
});

export const buttonPrimary = {
  raised: true,
  buttonStyle: {
    width: '100%',
    borderRadius: 25,
    backgroundColor: primaryColor,
  },
  titleStyle: {
    color: contrastColor,
  },
};

export const buttonSecondary = {
  raised: true,
  buttonStyle: {
    backgroundColor: secondaryColor,
  },
  titleStyle: {
    color: contrastColor,
  },
};
export const circleButton = {
  raised: true,
  buttonStyle: {
    backgroundColor: dangerColor,
    borderRadius: 100,
  },
  containerStyle: {
    borderRadius: 100,
    backgroundColor: dangerColor,
  },
  titleStyle: {
    color: contrastColor,
  },
};

export const header = {
  containerStyle: {
    backgroundColor: primaryColor,
    borderWidth: 0,
    borderBottomWidth: 0,
  },
  leftContainerStyle: {flexGrow: 0.3},
  centerContainerStyle: {flexGrow: 0.6},
  rightContainerStyle: {flex: 0.1},
};
export const headerChild = {
  containerStyle: {
    backgroundColor: 'transparent',
    borderWidth: 0,
    borderBottomWidth: 0,
  },
  leftContainerStyle: {flexGrow: 0.3},
  centerContainerStyle: {flexGrow: 0.6},
  rightContainerStyle: {flex: 0.1},
};

export const headerTextStyle = {
  style: {
    fontSize: appNameSize,
    color: appNameColor,
    fontWeight: 'bold',
  },
};

export const inputSearch = {
  placeholderTextColor: 'gray',
  containerStyle: {
    borderWidth: 0,
    borderRadius: 25,
    height: '60%',
    width: '100%',
    borderColor: 'grey',
    backgroundColor: '#e6e6e6',
  },
  inputContainerStyle: {
    borderBottomWidth: 0,
  },
};
export const inputRegular = {
  placeholderTextColor: 'gray',
  containerStyle: {
    borderWidth: 0,
    borderRadius: 25,
    width: '100%',
  },
  inputContainerStyle: {
    borderRadius: 25,
    borderBottomWidth: 0,
    backgroundColor: '#e6e6e6',
  },
  labelStyle: {
    color: '#e6e6e6',
  },
};
export const imgCard = {
  backgroundColor: '#FFE4E4',
  containerStyle: {
    borderTopLeftRadius: 25,
    borderBottomLeftRadius: 25,
  },
  style: {
    flex: 1,
    aspectRatio: 1,

    resizeMode: 'contain',
  },
};
