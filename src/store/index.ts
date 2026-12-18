import { combineReducers, configureStore } from '@reduxjs/toolkit'
import { useDispatch, useSelector } from 'react-redux'
import { deezerApi } from './deezerApi'
import homeReducer from './homeSlice'
import likedReducer from './likedSlice'
import playerReducer from './playerSlice'
import recentReducer from './recentSlice'
import searchReducer from './searchSlice'
import { loadState, saveState } from './storage'

const rootReducer = combineReducers({
  [deezerApi.reducerPath]: deezerApi.reducer,
  home: homeReducer,
  liked: likedReducer,
  player: playerReducer,
  recent: recentReducer,
  search: searchReducer,
})

export function createStore() {
  const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(deezerApi.middleware),
    preloadedState: loadState(),
  })

  // salva solo quando cambiano preferiti o recenti, non a ogni azione
  let saved = store.getState()
  store.subscribe(() => {
    const state = store.getState()
    if (state.liked === saved.liked && state.recent === saved.recent) return
    saved = state
    saveState({ liked: state.liked, recent: state.recent })
  })

  return store
}

export type AppStore = ReturnType<typeof createStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']

export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()
