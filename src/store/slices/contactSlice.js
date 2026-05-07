import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { axiosInstance } from "../../lib/axios";
import { toast } from "react-toastify";

// ===== Create Contact Message =====
export const createContactMessage = createAsyncThunk(
  "contact/createContactMessage",
  async (formData, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post(
        "/contact/createContactMessage",
        formData,
      );

      toast.success(data.message);

      return data;
    } catch (error) {
      const message =
        error.response?.data?.message || "Failed to send message.";

      toast.error(message);
      return rejectWithValue(message);
    }
  },
);

// ===== Create Newsletter Subscriber =====
export const createNewsletterSubscriber = createAsyncThunk(
  "newsletter/createSubscriber",
  async (email, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post(
        "/newsletter/createNewsletterSubscribers",
        { email }, // backend expects { email }
      );

      toast.success(data.message);

      return data; // optional (for future use)
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Failed to subscribe.";

      toast.error(message);
      return rejectWithValue(message);
    }
  },
);

// If sends from frontend: dispatch(createNewsletterSubscriber({ email }));
// then  async ({ email }), { rejectWithValue }) => {

// otherwise thunk receives: email = { email: "test@mail.com" } // object
// Final look when fetch - {"email":"dip.akand9899@gmail.com"}

/* Final request sent to backend:
  {
    "email": {
      "email": "test@mail.com"
    }
  }

Backend expects:
  {
    "email": "test@mail.com"
  }
*/

// ===================
// Contact Redux Slice
// ===================
const contactSlice = createSlice({
  name: "contact", // slice name

  // ===== INITIAL STATE =====
  initialState: {
    loading: false,
    success: false,
    contacts: [],
  },

  // ===== EXTRA REDUCERS =====
  // these handle async thunk actions
  extraReducers: (builder) => {
    builder

      // ===== Create Contact Message =====
      .addCase(createContactMessage.pending, (state) => {
        state.loading = true;
      })
      .addCase(createContactMessage.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(createContactMessage.rejected, (state) => {
        state.loading = false;
      })

      // ===== Create Newsletter Subscriber =====
      .addCase(createNewsletterSubscriber.pending, (state) => {
        state.loading = true;
        state.success = false;
      })
      .addCase(createNewsletterSubscriber.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(createNewsletterSubscriber.rejected, (state) => {
        state.loading = false;
        state.success = false;
      });
  },
});

export default contactSlice.reducer;

/* Why do we return data in createAsyncThunk?

Inside your thunk:
  const { data } = await axiosInstance.post(
    "/contact/createContactMessage",
    formData
  );

return data.data;

  => This return is NOT just returning to the function
  => It actually becomes the payload of the fulfilled action

What really happens internally

When you do: dispatch(createContactMessage(formData));

Redux Toolkit automatically dispatches 3 actions:

1. Pending
  {
    type: "contact/createContactMessage/pending"
  }
2. Fulfilled (THIS is where your return goes)
  {
    type: "contact/createContactMessage/fulfilled",
    payload: data.data   // comes from your "return"
  }
3. Rejected (if error)
  {
    type: "contact/createContactMessage/rejected",
    payload: "error message"
  }

So in short: return data.data => sends data to Redux store via action.payload

How you would use it (if needed)
Right now you’re not using it, but you can:
  .addCase(createContactMessage.fulfilled, (state, action) => {
    state.loading = false;

    console.log(action.payload); // this is data.data
  });

Then why return if not using it?
  Future-proof
  Maybe later you want to store messages in contacts
  Cleaner architecture
  Thunk handles API → returns data
  Slice decides what to do with it
  Reusable

If backend returns:
  {
    "success": true,
    "message": "Message sent",
    "data": {
      "id": 1,
      "name": "Dip"
    }
  }

Then: return data.data;

payload becomes:
  {
    id: 1,
    name: "Dip"
  }

If you don’t return anything: return; // or nothing
Then: action.payload === undefined

You return data so Redux can:
  pass it into fulfilled
  make it available as action.payload
*/
