// import axios from 'axios';
import {ApolloClient, InMemoryCache} from '@apollo/client';

// // Set config defaults when creating the instance
// export const API = axios.create({
//   // baseURL: 'http://localhost:5000/api/v1',
//   baseURL: 'http://localhost:5000/graphql',
// });

export const client = new ApolloClient({
  uri: 'https://chatime-machine.herokuapp.com/graphql',
  cache: new InMemoryCache(),
});
