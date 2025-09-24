import { createSlice , createAsyncThunk } from "@reduxjs/toolkit";
import instance from "../apis/instance";


const initialState = {
    pets:JSON.parse(localStorage.getItem('pets'))||[],
    loading:false,
    error:null
}

export const addPetThunk = createAsyncThunk(
    '/pet/addpet',
    async(petdata,{rejectWithValue})=>{
        try {
            const {data} = await instance.post("/pet/addpet",petdata,{
                withCredentials:true,
            });
            return data;
        } catch (error) {
            return rejectWithValue({message:error?.response?.data?.message || error.message})
        }
    }
) 
export const updatePetStatusThunk = createAsyncThunk(
  'pet/update-pet-status',
  async (petId, { rejectWithValue }) => {
    try {
      const { data } = await instance.put(`/pet/update-pet-status/${petId}`, {}, {
        withCredentials: true,
      });
      return data;
    } catch (error) {
      return rejectWithValue({
        message: error?.response?.data?.message || error.message,
      });
    }
  }
);
export const deletePetThunk =  createAsyncThunk(
    'product/delete-pet',
    async (petID,{rejectWithValue})=>{
        try {
            const {data} = await instance.delete(`/product/delete-pet/${petID                                                                                                                               }`,{
                withCredentials:true
            });
            return data;
        } catch (error) {
              return rejectWithValue({message:error?.response?.data?.message || error.message})
        }
    }
)
const petSlice = createSlice({
    name:"petSlice",
    initialState,
    reducers:{
        addpet:(state,action)=>{
            state.pets = [...state.pets,{...action.payload}];
            localStorage.setItem('pets',JSON.stringify(state.pets));
        },
    },
     extraReducers:(builder)=>{
            builder
            .addCase(addPetThunk.pending, (state)=>{
                state.loading = true;
                state.error= null;
            }).addCase(addPetThunk.fulfilled, (state,action)=>{
                state.loading = false;
                state.error= null;
                state.pets = [...state.pets,{...action.payload.pet  }]
                localStorage.setItem('pets',JSON.stringify(state.pets));
            }).addCase(addPetThunk.rejected, (state,action)=>{
                state.loading = false;
                state.error= action.payload.message;
            })
            .addCase(updatePetStatusThunk.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updatePetStatusThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;

                const updatedPetIndex = state.pets.findIndex((pet) => pet._id === action.payload.pet._id);

                if (updatedPetIndex !== -1) {
                state.pets[updatedPetIndex] = action.payload.pet;
                 localStorage.setItem("pets", JSON.stringify(state.pets));
                }
            })
            .addCase(updatePetStatusThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload.message;
            })
                .addCase(deletePetThunk.pending, (state) => {
                    state.loading = true;
                    state.error = null;
                }).addCase(deletePetThunk.fulfilled, (state, action) => {
                    state.loading = false;
                    state.error = null;
                    const prevPets = [...state.pets]
                    const updatePets = prevPets.filter((pr) => pr._id !== action.payload.pet._id)
                    state.pets = updatePets;
                    localStorage.setItem('pets', JSON.stringify(state.pets));
                }).addCase(deletePetThunk.rejected, (state, action) => {
                    state.loading = false;
                    state.error = action.payload.message
                })
     }
})
export const {addpet} = petSlice.actions;
export default petSlice.reducer
