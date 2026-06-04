import { createStore } from "redux";

const counterReducer = (state = { counter: 0 }, action) => {
  if (state.type === "increment") {
    counter: state.counter + 1;
    return state;
  }
  return state;
};
const store = createStore();
