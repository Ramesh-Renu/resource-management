import { createSelector, createSlice } from "@reduxjs/toolkit";
import { loginAction, logoutAction, userInfoAction, userDetailsByIdAction } from "../actions";

const initialState = {
  activeUser: {
    data: {
      accessToken: null,
      details: null,
      restrictions: null
    },
    loading: false,
    error: null,
  },
  logout: {
    loading: false,
    error: null,
  },
  // userProfile: {
  //   data: [],
  //   loading: false,
  //   error: null,
  // },
  // userInfo: {
  //   data: [],
  //   loading: false,
  //   error: null,
  // },
  userDetailsById: {
    data: [],
    loading: false,
    error: null,
  },
};

const authSlice = createSlice({
  name: "auth",
  initialState: initialState,
  reducers: {
    setAuthAction: (state, action) => {
      state.activeUser.data.accessToken = action.payload;
    },
  },
  extraReducers: builder => {
    builder.addCase(loginAction.pending, (state, action) => {
      state.activeUser.loading = true;
    });
    builder.addCase(loginAction.fulfilled, (state, action) => {
      const { data } = action.payload;
      state.activeUser.data.accessToken = data;
      state.activeUser.loading = false;
      state.activeUser.error = null;
    });
    builder.addCase(loginAction.rejected, (state, action) => {
      state.activeUser.error = action.error;
      state.activeUser.loading = false;
    });

    // builder.addCase(userProfileAction.pending, (state, action) => {
    //   state.userProfile.loading = true;
    //   state.userProfile.data = {};
    // });
    // builder.addCase(userProfileAction.fulfilled, (state, action) => {
    //   const { data } = action.payload;
    //   state.userProfile.data = data;
    //   state.userProfile.loading = false;
    //   state.userProfile.error = null;
    // });
    // builder.addCase(userProfileAction.rejected, (state, action) => {
    //   state.userProfile.error = action.error;
    //   state.userProfile.loading = false;
    // });

    builder.addCase(logoutAction.pending, (state, action) => {
      state.logout.loading = true;
      state.activeUser.data = {};
      // localStorage.removeItem(ACCOUNT_KEY);
    });
    builder.addCase(logoutAction.fulfilled, (state, action) => {
      state.logout.data.loading = false;
      state.logout.data.error = null;
    });
    builder.addCase(logoutAction.rejected, (state, action) => {
      state.logout.data.error = action.error;
      state.logout.data.loading = false;
    });

    /** CURRENT USER INFO */
    builder.addCase(userInfoAction.pending, (state, action) => {
      state.activeUser.loading = true;
    });
    builder.addCase(userInfoAction.fulfilled, (state, action) => {
        const data = action.payload;
        state.activeUser.data.details = data;
        
        /** FORMAT USER RESTRICTION */
        if(data.userRoleResponseDetail){
          const userRestrictions = data.userRoleResponseDetail.reduce((acc, item) => {
            const { permission, details } = item;
            const restriction = {};
          
            details.forEach((detail) => {
              const { type, ischecked } = detail;
              restriction[`can${type}`] = ischecked;
            });
          
            acc[permission.split(' ').join('_').toLowerCase()] = restriction;
          
            return acc;
          }, {});
          state.activeUser.data.restrictions = userRestrictions;
        }
        
        state.activeUser.loading = false;
    });
    builder.addCase(userInfoAction.rejected, (state, action) => {
        state.fetchError = action.error;
        state.activeUser.loading = false;
    });

    /** USER INFO BY ID */
    builder.addCase(userDetailsByIdAction.pending, (state, action) => {
      state.userDetailsById.loading = true;
    });
    builder.addCase(userDetailsByIdAction.fulfilled, (state, action) => {
        const data = action.payload;
        state.userDetailsById.data = data;
        state.userDetailsById.loading = false;
    });
    builder.addCase(userDetailsByIdAction.rejected, (state, action) => {
        state.fetchError = action.error;
        state.userDetailsById.loading = false;
    });
  },
});

export const { setAuthAction } = authSlice.actions;
export default authSlice;

export const authSelector = createSelector(
  [
    state => state.auth.activeUser.data,
    state => state.auth.activeUser.loading,
    state => state.auth.activeUser.error,
    state => state.auth.logout.loading,
    state => state.auth.logout.error,
  ],
  (data, loading, error, logoutLoading, logoutError) => ({
    data,
    loading,
    error,
    logoutLoading,
    logoutError,
  })
);