import { createReducer }from "@reduxjs/toolkit"

const initialState = {
    count:0
}

export const countReducer = createReducer(initialState,(builder) =>{
    builder.addCase(null,()=>{})
})