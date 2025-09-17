import { createSlice } from "@reduxjs/toolkit"

export type OptionKey = 'All' | 'Files' | 'People' | 'Chats' | 'Lists'

type OptionsState = {
  enabled: OptionKey[]
}

const initialState: OptionsState = {
  // By default show All (always on), Files, and People
  enabled: ['All', 'Files', 'People']
}

export const optionsSlice = createSlice({
  name: 'options',
  initialState,
  reducers: {
    toggleOption: (state, { payload }: { payload: OptionKey }) => {
      if (payload === 'All') return; // All is always on
      const exists = state.enabled.includes(payload)
      state.enabled = exists
        ? state.enabled.filter((k) => k !== payload)
        : [...state.enabled, payload]
    },
    enableOption: (state, { payload }: { payload: OptionKey }) => {
      if (!state.enabled.includes(payload)) state.enabled.push(payload)
    },
    disableOption: (state, { payload }: { payload: OptionKey }) => {
      if (payload === 'All') return
      state.enabled = state.enabled.filter((k) => k !== payload)
    },
    resetDefault: (state) => {
      state.enabled = ['All', 'Files', 'People']
    },
  },
})

export const { toggleOption, enableOption, disableOption, resetDefault } = optionsSlice.actions
export default optionsSlice.reducer