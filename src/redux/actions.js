export const ADD_TO_CART = 'ADD_TO_CART';
export const REMOVE_FROM_CART = 'REMOVE_FROM_CART';
export const DECREASE_QUANTITY = 'DECREASE_QUANTITY';

/**
 * Action to add a car variation to the cart with a specified quantity.
 * @param {Object} car - The car object with selectedColor and selectedTires.
 * @param {number} [quantity=1] - Number of cars to add.
 * @returns {Object} Redux action.
 */
export const addToCart = (car, quantity = 1) => {
  const action = {
    type: ADD_TO_CART,
    payload: { car, quantity },
  };
  return action;
};

/**
 * Action to decrease car variation quantity in the cart.
 * @param {string} cartItemId - Unique composite ID of the cart item.
 * @returns {Object} Redux action.
 */
export const decreaseQuantity = (cartItemId) => {
  const action = {
    type: DECREASE_QUANTITY,
    payload: cartItemId,
  };
  return action;
};

/**
 * Action to completely remove a car variation from the cart.
 * @param {string} cartItemId - Unique composite ID of the cart item.
 * @returns {Object} Redux action.
 */
export const removeFromCart = (cartItemId) => {
  const action = {
    type: REMOVE_FROM_CART,
    payload: cartItemId,
  };
  return action;
};