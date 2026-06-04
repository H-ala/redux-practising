import { configureStore } from "@reduxjs/toolkit";

import auth from "./auth";
import counter from "./counter";

const store = configureStore({
  reducer: { counter: counter.reducer, auth: auth.reducer },
});

export const counterActions = counter.actions;
export const authActions = auth.actions;
export default store;
