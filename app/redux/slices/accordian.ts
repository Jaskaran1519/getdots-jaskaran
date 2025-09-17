import { createSlice } from "@reduxjs/toolkit";

const initialState: boolean = false

export const accordianSlice = createSlice({
    initialState,
    name:"accordianToggle",
    reducers:{
        toggleAccordian: (state)=> !state,
        openAccordian: () => true,
        closeAccordian: () => false,
        setAccordian: (_state, action: { payload: boolean }) => action.payload,
    }
})

export const {toggleAccordian, openAccordian, closeAccordian, setAccordian} = accordianSlice.actions
export default accordianSlice.reducer