import {action} from 'easy-peasy';

export default {
  isLogin: false,
  //
  toggle: action((state, id) => {
    isLogin: true;
  }),
};
