import { configureStore } from '@reduxjs/toolkit'
import accordianSlice from './slices/accordian'
import optionsReducer from './slices/options'


export const store = configureStore({
  reducer: {
  accordian: accordianSlice,
  options: optionsReducer,
  },
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch