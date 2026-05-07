import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { axiosInstance } from "../../lib/axios";
import { toast } from "react-toastify";
import { toggleAuthPopup } from "./popupSlice";

// createAsyncThunk is used when you want to run async codes such as: API request, database request, fetch data, login, register etc
// Because reducers must be pure, so async code cannot run inside reducers directly.
// ====================
// ===== Register =====
// ====================
export const register = createAsyncThunk(
  "auth/register", // Redux action type name, belongs to Redux ("api/register" or "thunk/register", "reducer/register" => any suitable name)
  // Redux Auto Creates 3 actions - pending -> before request, fulfilled -> request success, rejected -> request failed
  async (data, thunkAPI) => {
    // this is async function
    // data = user input
    // thunkAPI = gives extra tools like dispatch, reject, getState, abort, signal, fullfillWithValue, requestId, extra
    try {
      const res = await axiosInstance.post("/auth/register", data); // API endpoint or Route, goes to server or belongs to the backend
      // toast.success("Registration Successful!");
      // console.log("API DATA:", res.data);
      toast.success(res.data.message);
      thunkAPI.dispatch(toggleAuthPopup());
      return res.data.user; // this whole object becomes action.payload
    } catch (error) {
      toast.error(error.response.data.message);
      return thunkAPI.rejectWithValue(error.response.data.message);
    }
  },
);

// =================
// ===== Login =====
// =================
export const login = createAsyncThunk("auth/login", async (data, thunkAPI) => {
  try {
    const res = await axiosInstance.post("/auth/login", data);

    // console.log("API DATA:", res);
    // console.log("API DATA:", res.data);

    toast.success(res.data.message);
    thunkAPI.dispatch(toggleAuthPopup());
    return res.data.user; // this whole object becomes action.payload
  } catch (error) {
    toast.error(error.response.data.message);
    return thunkAPI.rejectWithValue(error.response.data.message);
  }
});

// ====================
// ===== Get User =====
// ====================
export const getUser = createAsyncThunk("auth/getUser", async (_, thunkAPI) => {
  try {
    const res = await axiosInstance.get("/auth/me");
    return res.data.user;
  } catch (error) {
    return thunkAPI.rejectWithValue(
      error.response.data.message || "Failed to fetch or get user.",
    );
  }
});

// ==================
// ===== Logout =====
// ==================
export const logout = createAsyncThunk("auth/logout", async (_, thunkAPI) => {
  try {
    // const res = await axiosInstance.get("/auth/logout");
    await axiosInstance.get("/auth/logout");
    thunkAPI.dispatch(toggleAuthPopup());
    return null; // authUser will be cleared in reducer
  } catch (error) {
    toast.error(error.response.data.message);
    return thunkAPI.rejectWithValue(
      error.response.data.message || "Failed to logout.",
    );
  }
});

// ===========================
// ===== Forgot Password =====
// ===========================
export const forgotPassword = createAsyncThunk(
  "auth/forgot/password",
  async (email, thunkAPI) => {
    try {
      // const res = await axiosInstance.post(
      //   "/auth/password/forgot?frontendUrl=https://deep-store-pern.netlify.app",
      //   email,
      // );
      const res = await axiosInstance.post(
        "/auth/password/forgot?type=frontend",
        email,
      );
      toast.success(res.data.message);
      return null;
    } catch (error) {
      toast.error(error.response.data.message);
      return thunkAPI.rejectWithValue(error.response.data.message);
    }
  },
);

// ==========================
// ===== Reset Password =====
// ==========================
export const resetPassword = createAsyncThunk(
  "auth/password/reset",
  async ({ token, password, confirmPassword }, thunkAPI) => {
    try {
      const res = await axiosInstance.put(`/auth/password/reset/${token}`, {
        password,
        confirmPassword,
      });
      toast.success(res.data.message);
      return res.data.user;
    } catch (error) {
      const message =
        error.response.data.message ||
        "Something went wrong. Please try again.";
      toast.error(message);
      return thunkAPI.rejectWithValue(message);
    }
  },
);

// ===========================
// ===== update Password =====
// ===========================
export const updatePassword = createAsyncThunk(
  "auth/password/update",
  async (data, thunkAPI) => {
    try {
      const res = await axiosInstance.put("/auth/password/update", data);
      toast.success(res.data.message);
      return null;
    } catch (error) {
      const message = error.response.data.message;
      toast.error(message);
      return thunkAPI.rejectWithValue(message);
    }
  },
);

// ==========================
// ===== update Profile =====
// ==========================
export const updateProfile = createAsyncThunk(
  "auth/profile/update",
  async (data, thunkAPI) => {
    try {
      const res = await axiosInstance.put("/auth/profile/update", data);
      toast.success(res.data.message);
      return res.data.user; // this whole object becomes action.payload
    } catch (error) {
      const message = error.response.data.message;
      toast.error(message);
      return thunkAPI.rejectWithValue(message);
    }
  },
);

// ================
// AUTH REDUX SLICE
// ================
const authSlice = createSlice({
  name: "auth", // slice name

  // ----------- INITIAL STATE -----------
  initialState: {
    authUser: null, // stores logged-in user info
    isSigningUp: false, // loading state during signup request
    isLoggingIn: false, // loading state during login request
    isUpdatingProfile: false, // updating user profile
    isUpdatingPassword: false, // updating password
    isRequestingForToken: false, // forgot password email
    isCheckingAuth: true, // checking if user already logged in
  },

  // ----------- EXTRA REDUCERS -----------
  // these handle async thunk actions
  extraReducers: (builder) => {
    builder

      // ===== REGISTER =====
      .addCase(register.pending, (state) => {
        state.isSigningUp = true; // start loading
      })
      .addCase(register.fulfilled, (state, action) => {
        state.isSigningUp = false; // stop loading
        // console.log("PAYLOAD:", action.payload);
        state.authUser = action.payload; // store user
      })
      .addCase(register.rejected, (state) => {
        state.isSigningUp = false; // stop loading even after error
      })

      // ===== LOGIN =====
      .addCase(login.pending, (state) => {
        state.isLoggingIn = true;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoggingIn = false;

        console.log("PAYLOAD:", action.payload);
        state.authUser = action.payload; // action.payload = API response
      })
      .addCase(login.rejected, (state) => {
        state.isLoggingIn = false;
      })

      // ===== GET USER (already logged in check) =====
      .addCase(getUser.pending, (state) => {
        state.isCheckingAuth = true; // start checking
        state.authUser = null; // clear first
      })
      .addCase(getUser.fulfilled, (state, action) => {
        state.isCheckingAuth = false;
        state.authUser = action.payload; // found user
      })
      .addCase(getUser.rejected, (state) => {
        state.isCheckingAuth = false;
        state.authUser = null; // no user found
      })

      // ===== LOGOUT =====
      .addCase(logout.fulfilled, (state) => {
        state.authUser = null; // remove user
      })
      .addCase(logout.rejected, (state, action) => {
        state.authUser = action.payload; // optional
      })

      // ===== FORGOT PASSWORD =====
      .addCase(forgotPassword.pending, (state) => {
        state.isRequestingForToken = true;
      })
      .addCase(forgotPassword.fulfilled, (state) => {
        state.isRequestingForToken = false;
      })
      .addCase(forgotPassword.rejected, (state) => {
        state.isRequestingForToken = false;
      })

      // ===== RESET PASSWORD =====
      .addCase(resetPassword.pending, (state) => {
        state.isUpdatingPassword = true;
      })
      .addCase(resetPassword.fulfilled, (state, action) => {
        state.isUpdatingPassword = false;
        state.authUser = action.payload;
      })
      .addCase(resetPassword.rejected, (state) => {
        state.isUpdatingPassword = false;
      })

      // ===== UPDATE PASSWORD (old password → new password) =====
      .addCase(updatePassword.pending, (state) => {
        state.isUpdatingPassword = true;
      })
      .addCase(updatePassword.fulfilled, (state) => {
        state.isUpdatingPassword = false;
      })
      .addCase(updatePassword.rejected, (state) => {
        state.isUpdatingPassword = false;
      })

      // ===== UPDATE PROFILE =====
      .addCase(updateProfile.pending, (state) => {
        state.isUpdatingProfile = true;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.isUpdatingProfile = false;
        state.authUser = action.payload; // update info, action.payload = updated user from backend
      })
      .addCase(updateProfile.rejected, (state) => {
        state.isUpdatingProfile = false;
      });
  },
});

export default authSlice.reducer;

/*  extraReducers listens to asyncThunk actions such as
        register
        login
        getUser
        logout
        updateProfile
        etc.

Each asyncThunk has 3 phases:
      ✔ pending
      ✔ fulfilled
      ✔ rejected
So extraReducers helps update state depending on request status.

    .addCase(register.pending, (state) => {
      state.isSigningUp = true;
    })
    When the register request starts → loading = true.

    .addCase(register.fulfilled, (state, action) => {
      state.isSigningUp = false;
      state.authUser = action.payload;
    })
    When API returns success →
        = stop loading
        = save user in Redux state

    addCase(register.rejected, (state) => {
      state.isSigningUp = false;
    })
    If register failed → stop loader.


    Every async action updates state like:

          API phase	   What we do
          pending	     show loader
          fulfilled	   save success data
          rejected	   stop loader


Because component can know what’s happening:
  const { isLoggingIn, authUser } = useSelector((state)=>state.auth)

    then in UI:
    = show “loading…” while login is pending
    = show user info when fulfilled

    => This slice stores user authentication state, and updates it when register/login/logout actions happen.

*/

/* const authSlice = createSlice({
  name: "auth",
  initialState: {
    authUser: null,
    isSigningUp: false,
    isLoggingIn: false,
    isUpdatingProfile: false,
    isUpdatingPassword: false,
    isRequestingForToken: false,
    isCheckingAuth: true,
  },
  extraReducers: (builder) => {
    builder
      .addCase(register.pending, (state) => {
        state.isSigningUp = true;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.isSigningUp = false;
        state.authUser = action.payload;
      })
      .addCase(register.rejected, (state) => {
        state.isSigningUp = false;
      })

      .addCase(login.pending, (state) => {
        state.isLoggingIn = true;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoggingIn = false;
        state.authUser = action.payload;
      })
      .addCase(login.rejected, (state) => {
        state.isLoggingIn = false;
      })

      .addCase(getUser.pending, (state) => {
        state.isCheckingAuth = true;
        state.authUser = null;
      })
      .addCase(getUser.fulfilled, (state, action) => {
        state.isCheckingAuth = false;
        state.authUser = action.payload;
      })
      .addCase(getUser.rejected, (state) => {
        state.isCheckingAuth = false;
        state.authUser = null;
      })

      .addCase(logout.fulfilled, (state) => {
        state.authUser = {};
      })
      .addCase(logout.rejected, (state, action) => {
        state.authUser = action.payload;
      })

      .addCase(forgotPassword.pending, (state) => {
        state.isRequestingForToken = true;
      })
      .addCase(forgotPassword.fulfilled, (state) => {
        state.isRequestingForToken = false;
      })
      .addCase(forgotPassword.rejected, (state) => {
        state.isRequestingForToken = false;
      })

      .addCase(resetPassword.pending, (state) => {
        state.isUpdatingPassword = true;
      })
      .addCase(resetPassword.fulfilled, (state, action) => {
        state.isUpdatingPassword = false;
        state.authUser = action.payload;
      })
      .addCase(resetPassword.rejected, (state) => {
        state.isUpdatingPassword = false;
      })

      .addCase(updatePassword.pending, (state) => {
        state.isUpdatingPassword = true;
      })
      .addCase(updatePassword.fulfilled, (state) => {
        state.isUpdatingPassword = false;
      })
      .addCase(updatePassword.rejected, (state) => {
        state.isUpdatingPassword = false;
      })

      .addCase(updateProfile.pending, (state) => {
        state.isUpdatingProfile = true;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.isUpdatingProfile = false;
        state.authUser = action.payload;
      })
      .addCase(updateProfile.rejected, (state) => {
        state.isUpdatingProfile = false;
      });
  },
}); */
