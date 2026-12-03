import { legacy_createStore as createStore } from 'redux';
import { cartReducer } from './reducers';

/**
 * Loads saved cart state from localStorage.
 * @returns {Object|undefined} Saved state or undefined if none exists.
 */
const loadState = () => {
  let state;
  try {
    const serializedState = localStorage.getItem('carShopCart');
    if (serializedState !== null) {
      state = JSON.parse(serializedState);
    }
  } catch (error) {
    console.error('Failed to load cart from localStorage:', error);
  }
  return state;
};

/**
 * Saves current cart state to localStorage.
 * @param {Object} state - Current Redux state.
 */
const saveState = (state) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem('carShopCart', serializedState);
  } catch (error) {
    console.error('Failed to save cart to localStorage:', error);
  }
};

const persistedState = loadState();
const store = createStore(cartReducer, persistedState);

store.subscribe(() => {
  saveState({
    cartItems: store.getState().cartItems,
  });
});

export default store;