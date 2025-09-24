import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";
import instance from "../apis/instance";

const initialState = {
    orders:JSON.parse(localStorage.getItem('orders'))||[], 
}

export const buyProductsFromCartThunk = createAsyncThunk(
  "order/buyProductsFromCart",
  async (payload, { rejectWithValue }) => {
    try {
      const {data} = await instance.post("/order/checkout", payload,{
        withCredentials:true
       });
      return data; 
    } catch (error) {
      return rejectWithValue(error?.response?.data || error.message);
    }
  }
);
export const updateOrderStatusThunk = createAsyncThunk(
  "order/updateOrderStatus",
  async ({_id, status }, { rejectWithValue }) => {
    try {
      
      const {data} = await instance.put(`/order/update-order-status/${_id}`, { status }, {
        withCredentials:true,
      });
      return data
    } catch (error) {
      return rejectWithValue(error?.response?.data || error.message);
    }
  }
);

const orderSlice = createSlice({
    name:"orderSlice",
    initialState,
    reducers:{

    },
    extraReducers:(builder)=>{
        builder
        .addCase(buyProductsFromCartThunk.pending, (state) => {
                state.loading = true;
                state.error = null;
            }).addCase(buyProductsFromCartThunk.fulfilled, (state,action)=>{
               state.loading = false;
               state.error = null;
               state.orders.push(action.payload.order);
            localStorage.setItem("orders", JSON.stringify(state.orders));
            if (action.payload.order?.products) {
              action.payload.order.products.forEach(item => {
                const product = state.products?.find(p => p._id === item.productId);
                if (product) {
                  product.productStock -= item.quantity;
                }
              });
            }
            })
            .addCase(buyProductsFromCartThunk.rejected, (state,action)=>{
                state.loading = false;
                state.error = action.payload.message
            })
            .addCase(updateOrderStatusThunk.pending, (state) => {
                state.loading = true;
                state.error = null;
            }).addCase(updateOrderStatusThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.error= null;
              const orderIndex = state.orders.findIndex((odr) => odr._id === action.payload.order._id);
              if (orderIndex !== -1) {
                state.orders[orderIndex] = action.payload.order;
              }
            }).addCase(updateOrderStatusThunk.rejected, (state,action)=>{
                state.loading = false;
                state.error = action.payload.message
            })
    }
})

export default orderSlice.reducer