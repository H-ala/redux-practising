import { createStore } from "redux";

const counterReducer = (state, action) => {
  if (state.type === "increment") {
    state.counter++;
    return state;
  }
  return state;
};
const store = createStore();
