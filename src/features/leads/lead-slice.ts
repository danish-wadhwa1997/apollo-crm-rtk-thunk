import { createSlice } from "@reduxjs/toolkit";

const initialLeadState = {
  leads: [],
  selectedLead: {},
  filter: "",
  search: "",
  isLoading:false,
  error:{status:false, errorInfo:""}
};

const leadSlice = createSlice({
  name: "leads",
  initialState: initialLeadState,
  reducers: {
    getLeads: (state, action) => {
      state.leads = action.payload;
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    setLoading:(state, action)=>{
      state.isLoading=action.payload;
    },
    setError:(state, action)=>{
      state.error=action.payload;
    }

  },
});


export const {getLeads, setFilter, setSearch, setError, setLoading} = leadSlice.actions;
export const leadReducer=leadSlice.reducer;
