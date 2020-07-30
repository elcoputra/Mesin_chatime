import {gql} from '@apollo/client';

export const Drink = gql`
  query {
    drinks {
      _id
      name
      toppingId {
        name
      }
      liquidId {
        name
      }
      option
      thumbnail
    }
  }
`;
export const liquidQuery = gql`
  query {
    liquids {
      _id
      name
    }
  }
`;
export const toppingQuery = gql`
  query {
    toppings {
      _id
      name
    }
  }
`;
export const LOGIN = gql`
  query login($email: String!, $pass: String!) {
    login(email: $email, pass: $pass) {
      userId
      token
      tokenExpiration
    }
  }
`;
