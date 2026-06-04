import { createStore } from "redux";

const counterReducer = (state = { counter: 0 }, action) => {
  if (state.type === "increment") {
    state.counter++;
    return state;
  }
  return state;
};
const store = createStore();
