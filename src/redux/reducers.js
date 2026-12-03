import { ADD_TO_CART, REMOVE_FROM_CART, DECREASE_QUANTITY } from './actions';

const initialState = {
  cartItems: [],
};

/**
 * Reducer for managing shopping cart state with product variations.
 * @param {Object} state - Current state.
 * @param {Object} action - Dispatched action.
 * @returns {Object} New state.
 */
export const cartReducer = (state = initialState, action) => {
  let newState = state;

  switch (action.type) {
    case ADD_TO_CART: {
      const { car, quantity } = action.payload;
      const selectedColor = car.selectedColor || car.color;
      const selectedTires = car.selectedTires || 'Summer';
      const cartItemId = `${car.id}-${selectedColor}-${selectedTires}`;

      const existingItem = state.cartItems.find(
        (item) => item.cartItemId === cartItemId
      );

      if (existingItem) {
        newState = {
          ...state,
          cartItems: state.cartItems.map((item) =>
            item.cartItemId === cartItemId
              ? { ...item, quantity: item.quantity + quantity }
              : item
          ),
        };
      } else {
        newState = {
          ...state,
          cartItems: [
            ...state.cartItems,
            {
              ...car,
              selectedColor,
              selectedTires,
              cartItemId,
              quantity,
            },
          ],
        };
      }
      break;
    }

    case DECREASE_QUANTITY: {
      newState = {
        ...state,
        cartItems: state.cartItems
          .map((item) =>
            item.cartItemId === action.payload
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
          .filter((item) => item.quantity > 0),
      };
      break;
    }

    case REMOVE_FROM_CART: {
      newState = {
        ...state,
        cartItems: state.cartItems.filter(
          (item) => item.cartItemId !== action.payload
        ),
      };
      break;
    }

    default:
      newState = state;
  }

  return newState;
};