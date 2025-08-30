import { createSlice,createAsyncThunk, } from "@reduxjs/toolkit";
import instance from "../apis/instance";


const initialState = {
    adoptionList: JSON.parse(localStorage.getItem("adoptions")) || [],
    loading:false,
    error:null
}

export const submitAdoptionThunk = createAsyncThunk(
    'adoption/submitAdoption',
    async (formData,{rejectWithValue})=>{
        try {
            const {data} = await instance.post('/adoption/submit',formData,{
                withCredentials:true
            });
            if(!data.success){
                return rejectWithValue({message:data.message || "Adoption failled"})
            }
            return data;
        } catch (error) {
             return rejectWithValue({message:error?.response?.data?.message || error.message})
        }
    }
)

const adoptionSlice = createSlice({
    name:'adoptionSlice',
    initialState,
    reducers:{
      submitAdoption:(state,action)=>{
          state.adoptionList=[...state.adoptionList,{...action.payload.adoption}];
          localStorage.setItem("adoptions", JSON.stringify(state.adoptionList));
      }
     },
    extraReducers:(builder) => {
       builder
         .addCase(submitAdoptionThunk.pending, (state)=>{
              state.loading = true;
              state.error= null;
         }).addCase(submitAdoptionThunk.fulfilled, (state,action)=>{
              state.loading = false;
              state.error= null;
              state.adoptionList=[...state.adoptionList,{...action.payload.adoption}];
          localStorage.setItem("adoptions", JSON.stringify(state.adoptionList));
          }).addCase(submitAdoptionThunk.rejected, (state,action)=>{
                state.loading = false;
                state.error= action.payload.message;
    })   
    }
})
export const {clearAdoptionStatus} = adoptionSlice.actions;
export default adoptionSlice.reducer;