import {gql} from '@apollo/client';

export const DeleteDrink = gql`
  mutation deleteDrink($_id: ID!) {
    deleteDrink(_id: $_id) {
      _id
    }
  }
`;
export const CREATE_DRINK = gql`
  mutation createDrinks(
    $name: String!
    $toppingId: ID!
    $liquidId: ID!
    $option: String!
    $thumbnail: Int!
  ) {
    createDrinks(
      drinkInput: {
        name: $name
        toppingId: $toppingId
        liquidId: $liquidId
        option: $option
        thumbnail: $thumbnail
      }
    ) {
      _id
    }
  }
`;
// export const CreateDrink = gql`
// mutation createDrinks(
//   $name: String!
//   $toppingId: ID!
//   $liquidId: ID!
//   $option: String!
//   $thumbnail: Int!
// ) {
//     createDrinks(
//       drinkInput: {
//         name: $name
//         toppingId: $toppingId
//         liquidId: $liquidId
//         option: $option
//         thumbnail: $thumbnail
//       }
//     ) {
//       _id
//     }
//   }
// `;
