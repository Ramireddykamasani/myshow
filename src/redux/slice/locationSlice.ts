import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface ILocation {
    locationName: string
}

const initialState: ILocation = {
    locationName: "",
}

const locationSlice = createSlice({
    name: 'location',
    initialState,
    reducers: {
        selectLocation: (state, action: PayloadAction<string>) => {
            state.locationName = action.payload
        },
    },
})

export const { selectLocation } = locationSlice.actions

export default locationSlice.reducer