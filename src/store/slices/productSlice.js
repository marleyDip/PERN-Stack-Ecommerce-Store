import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { axiosInstance } from "../../lib/axios";
import { toast } from "react-toastify";
import { toggleAIModal } from "./popupSlice";

/* ==============================
  Fetch all products with review counts, optional filters, pagination, and sorting
============================== */
export const fetchAllProducts = createAsyncThunk(
  "product/fetchAll",
  async (
    {
      availability = "",
      price = "0-300000",
      category = "",
      ratings = "",
      search = "",
      page = 1,
      limit = 8,
    },
    thunkAPI,
  ) => {
    try {
      const params = new URLSearchParams();

      if (category) params.append("category", category);
      if (price) params.append("price", price);
      if (search) params.append("search", search);
      if (ratings) params.append("ratings", ratings);
      if (availability) params.append("availability", availability);
      if (page) params.append("page", page);
      if (limit) params.append("limit", limit);

      const res = await axiosInstance.get(`/product?${params.toString()}`);

      //console.log("Axios Return:", res);
      //console.log("API DATA:", res.data);

      return res.data; // action.payload
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response.data.message || "Failed to fetch products.",
      );
    }
  },
);

/* ==================
  Fetch All Category
================== */
export const fetchAllCategory = createAsyncThunk(
  "category/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/category/getAllCategory");

      //console.log("Fetch ALl Category", res);

      return res.data.allCategories;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch Category",
      );
    }
  },
);

/* ============================
  Fetch Single Product Details
============================ */
export const fetchProductDetails = createAsyncThunk(
  "product/singleProduct",
  async (id, thunkAPI) => {
    try {
      const res = await axiosInstance.get(`/product/singleProduct/${id}`, {
        signal: thunkAPI.signal,
      });

      return res?.data?.product;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.response?.data?.message ||
          error?.message ||
          "Failed to fetch product details.",
      );
    }
  },

  {
    condition: (id, { getState }) => {
      const { product } = getState();
      if (product?.productDetails?.id === id) return false;
    },
  },
);

/* export const fetchProductDetails = createAsyncThunk(
  "product/singleProduct",
  async (id, thunkAPI) => {
    try {
      //console.log("Product Details Fetching");
      //console.log("The id is -", id);

      const res = await axiosInstance.get(`/product/singleProduct/${id}`);

      //console.log(res);
      //console.log(res.data);

      return res.data.product;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response.data.message || "Failed to fetch product details.",
      );
    }
  },
); */

/* ===========
  Post Review
=========== */
export const postReview = createAsyncThunk(
  "product/post-new/review",
  async ({ productId, review }, thunkAPI) => {
    try {
      // console.log("The Product Id is -", productId);
      // console.log("The Review is - ", review);

      const res = await axiosInstance.put(
        `/product/post-new/review/${productId}`,
        review,
      );

      toast.success(res.data.message);
      // console.log("Post Review Response:", res.data);
      return res.data;

      // return res.data.review;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to post review");
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to post review.",
      );
    }
  },
);

/* =============
  Delete Review
============= */
export const deleteReview = createAsyncThunk(
  "product/delete/review",
  async ({ productId, reviewId }, thunkAPI) => {
    try {
      //console.log("The Product Id is -", productId);
      //console.log("The Review Id is - ", reviewId);

      const res = await axiosInstance.delete(
        `/product/delete/review/${productId}`,
      );

      //console.log("Delete Review Response:", res);
      toast.error(res.data.message);
      //return reviewId;

      //console.log("Delete Review Response:", res.data);

      // return BOTH reviewId & updated product Ratings
      // return {
      //   reviewId,
      //   UpdateProductRating: res.data.product,
      // };

      // return reviewId along with backend data
      return { reviewId, ...res.data };
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete review");
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to delete review.",
      );
    }
  },
);

/* =============================
  Fetch Product Details With AI
============================= */
export const fetchProductWithAI = createAsyncThunk(
  "product/ai-search",
  async (userPrompt, thunkAPI) => {
    try {
      //console.log("User Prompt -", userPrompt); // send frontend to backend

      const res = await axiosInstance.post("/product/ai-search", {
        userPrompt,
      }); // goes to backend - bridge

      //console.log("User Prompt ---", userPrompt); // receive backend to frontend

      thunkAPI.dispatch(toggleAIModal());
      return res.data;
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        "AI service unavailable. Please try again later.";

      toast.error(message);
      return thunkAPI.rejectWithValue(message);
    }
  },
);

/* ===================
  PRODUCT REDUX SLICE
=================== */
const productSlice = createSlice({
  name: "product", // slice name

  // ===== INITIAL STATE =====
  initialState: {
    loading: false,
    products: [],
    categories: [],
    productDetails: {},
    totalProducts: 0,
    topRatedProducts: [],
    newProducts: [],
    aiSearching: false,
    isReviewDeleting: false,
    isPostingReview: false,
    productReviews: [],
  },

  reducers: {
    clearProductDetails: (state) => {
      state.productDetails = null;
    },
  },

  // ===== EXTRA REDUCERS =====
  // these handle async thunk actions
  extraReducers: (builder) => {
    builder

      // =============================
      // ===== FETCH ALL PRODUCT =====
      // =============================
      .addCase(fetchAllProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAllProducts.fulfilled, (state, action) => {
        state.loading = false;

        state.products = action.payload.products;
        state.newProducts = action.payload.newProducts;
        state.topRatedProducts = action.payload.topRatedProducts;
        state.totalProducts = action.payload.totalProducts;
      })
      .addCase(fetchAllProducts.rejected, (state) => {
        state.loading = false;
      })

      // =============================
      // ===== FETCH ALL Category =====
      // =============================
      .addCase(fetchAllCategory.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAllCategory.fulfilled, (state, action) => {
        state.loading = false;
        //console.log(action.payload);

        state.categories = action.payload;
      })
      .addCase(fetchAllCategory.rejected, (state) => {
        state.loading = false;
      })

      // ================================
      // ===== FETCH SINGLE PRODUCT =====
      // ================================
      .addCase(fetchProductDetails.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProductDetails.fulfilled, (state, action) => {
        state.loading = false;

        state.productDetails = action.payload; // full product object - res.data.product
        state.productReviews = action.payload.reviews; // res.data.product.reviews
      })
      .addCase(fetchProductDetails.rejected, (state) => {
        state.loading = false;
      })

      // =======================
      // ===== Post Review =====
      // =======================
      .addCase(postReview.pending, (state) => {
        state.isPostingReview = true;
      })
      .addCase(postReview.fulfilled, (state, action) => {
        state.isPostingReview = false;

        //const { review, product } = action.payload;

        //const newReview = action.payload.review;
        //const updatedProduct = action.payload.product;

        //console.log("Post Review Payload:", action.payload);

        const {
          review: newReview,
          product: updatedProductRating,
          newProducts,
          topRatedProducts,
        } = action.payload; // destructuring res.data from backend - rename review to newReview and product to updatedProduct

        // ===============================
        // 1️⃣ Update or Insert Review List
        // ===============================
        // Find existing review by user_id
        const existingReviewIndex = state.productReviews.findIndex(
          (review) => review.reviewer?.user_id === newReview.reviewer.user_id,
        );

        // array index start from 0, if not found return -1
        if (existingReviewIndex !== -1) {
          //console.log("Updating existing review", newReview);

          // User already reviewed → update it
          state.productReviews[existingReviewIndex] = {
            ...state.productReviews[existingReviewIndex], // keep existing properties (review_id, reviewer, created_at, etc.)
            rating: Number(newReview.rating), // update only rating
            comment: newReview.comment, // update only comment
            updated_at: newReview.updated_at, // update updated_at timestamp
          };
        } else {
          //console.log("Adding new review", newReview);

          // First review → add it WITHOUT removing others
          state.productReviews.unshift(newReview);
        }

        // ====================================
        // 2️⃣ Update Product Rating Dynamically
        // ====================================
        if (state.productDetails?.id === updatedProductRating.id) {
          state.productDetails.ratings = Number(updatedProductRating.ratings);
        }

        // =================================
        // 3️⃣ update new products list
        // =================================
        if (newProducts) {
          state.newProducts = newProducts;
        }

        // =================================
        // 4️⃣ update top rated products list
        // =================================
        if (topRatedProducts) {
          state.topRatedProducts = topRatedProducts;
        }
      })
      .addCase(postReview.rejected, (state) => {
        state.isPostingReview = false;
      })

      // =========================
      // ===== Delete Review =====
      // =========================
      .addCase(deleteReview.pending, (state) => {
        state.isReviewDeleting = true;
      })
      .addCase(deleteReview.fulfilled, (state, action) => {
        state.isReviewDeleting = false;

        //console.log("Delete Review Payload:", action.payload);

        // console.log(
        //   "top rated products after delete:",
        //   action.payload.topRatedProducts
        // );

        // const { reviewId, UpdateProductRating, topRatedProducts } =
        //   action.payload;

        const {
          reviewId,
          product: updatedProductRating,
          newProducts,
          topRatedProducts,
        } = action.payload;

        // ===========================
        // 1️⃣ Remove Review from List
        // ===========================
        state.productReviews = state.productReviews.filter(
          (review) => review.review_id !== reviewId,

          // if both reviewId & product are returned
          //(review) => review.review_id !== action.payload.reviewId

          // if only reviewId is returned
          //(review) => review.review_id !== action.payload
        );

        // ====================================
        // 2️⃣ Update Product Rating Dynamically
        // ====================================
        if (state.productDetails?.id === updatedProductRating.id) {
          state.productDetails.ratings = Number(updatedProductRating.ratings);
        }

        // =================================
        // 3️⃣ update new products list
        // =================================
        if (newProducts) {
          state.newProducts = newProducts;
        }

        // =================================
        // 4️⃣ update top rated products list
        // =================================
        if (topRatedProducts) {
          state.topRatedProducts = topRatedProducts;
        }
      })
      .addCase(deleteReview.rejected, (state) => {
        state.isReviewDeleting = false;
      })

      // ==========================================
      // ===== product Details - AI Searching =====
      // ==========================================
      .addCase(fetchProductWithAI.pending, (state) => {
        state.aiSearching = true;
      })
      .addCase(fetchProductWithAI.fulfilled, (state, action) => {
        state.aiSearching = false;
        state.products = action.payload.products;
        state.totalProducts = action.payload.products.length;
      })
      .addCase(fetchProductWithAI.rejected, (state) => {
        state.aiSearching = false;
      });
  },
});

export const { clearProductDetails } = productSlice.actions;

export default productSlice.reducer;

// ====================
// Post & Delete review
// ====================

/* const { newReview: review, updateRating: product } = action.payload;

= You are trying to destructure the response, but the keys do not match what your backend is returning.

1️⃣ What your backend is actually returning

From your backend response:

  res.status(200).json({
    success: true,
    message: "Review posted.",
    review: fullReview.rows[0],
    product: {
      id: updatedProductRating.rows[0].id,
      ratings: updatedProductRating.rows[0].ratings,
    },
  });


So the payload shape is:

  action.payload = {
    success: true,
    message: "...",
    review: {...},
    product: { id, ratings }
  }

  => this line is right
  const { review: newReview, product: updatedProduct } = action.payload;

2️⃣ Why this line is WRONG ❌
  const { newReview: review, updateRating: product } = action.payload;

Because:
= newReview ❌ does not exist
= updateRating ❌ does not exist
So both values become undefined.

🔑 Key takeaway (important)
    => Redux destructuring must EXACTLY match backend response keys
    => If backend says product, Redux must say product.

 */

/* Delete Review Response: {success: true, message: 'Your review has been deleted', product: {…}}

=> It comes from server/controllers/productController.js backend
  res.status(200).json({
    success: true,

    message: "Your review has been deleted",

    product: updatedProductRating.rows[0], // here returning id & ratings only
  });

  So the response shape is:
    {
      message: "Your review has been deleted"

      product: {id: 'f12b37b9-bec9-4286-a26c-2d861c051f69', ratings: '0.00'}

      success: true
    }

    => res.data.product is used for fetch value from Database <-> Backend to frontend through Redux action.payload
    => res.data.product is NOT the full product object, it only has id & ratings

    return { reviewId, updatedProductRating: res.data.product };

    => Here you are returning BOTH reviewId & updated product ratings to the frontend Redux slice.
    action.payload = { reviewId, updatedProductRating: {id, ratings}  }

    2️⃣ updatedProductRating: res.data.product

    => This is an object destructuring with a new key name.
    => res.data.product is the product object returned by your backend after updating the rating.
    => updatedProductRating: is just renaming it for clarity in the frontend state.

    1️⃣ reviewId

    => This is a variable holding the ID of the review that was deleted (or updated).
    => By returning it, your Redux slice can know which review to remove or update in the frontend state.
    => Here, reviewId tells the slice which review to remove.

    So in summary:
    => reviewId → tells Redux which review was deleted/updated
    => updatedProductRating → lets Redux update the product's rating immediately in state without re-fetching.

    ============================================
    Delete Review Payload: {reviewId: 'd312a891-2705-48a7-aa66-eabe79a23a89', UpdateProductRating: {…}}
    so the payload shape is:
    {
      reviewId: "d312a891-2705-48a7-aa66-eabe79a23a89"
      UpdateProductRating: { id: "f12b37b9-bec9-4286-a26c-2d861c051f69", ratings: "0.00" }
    }

  Here we also destructure action.payload to get both values:

  const { reviewId, updateProduct: updatedProductRating  } = action.payload; // wrong - key names do not match

  const { reviewId, updatedProductRating: updateProduct  } = action.payload; // correct - key names match

  2️⃣ updatedProductRating: updateProduct
  => creates a variable called updateProduct and assigns it -> the value of action.payload.updatedProductRating.

  1️⃣ reviewId
  => directly creates a variable called reviewId with value "f8e16b0b-0627-45f9-b1c7-266952d6fcbb"

  Essentially:
    const reviewId = action.payload.reviewId;
    const updateProduct = action.payload.updatedProductRating;
*/

/* Post Review Response: {success: true, message: 'Updated your review', review: {…}, product: {…}}

{
  message: "Updated your review"

  product: { id: "f12b37b9-bec9-4286-a26c-2d861c051f69", ratings: "5.00" }

  review: {
    comment: "wow"

    rating: "5.00"

    review_id: "d312a891-2705-48a7-aa66-eabe79a23a89"

    reviewer: {
      user_id: "55764bc0-7bb6-4c60-8a4d-c7d7c91c1fff",

      user_image: {url: 'https://res.cloudinary.com/df4biggtk/image/upload/…4c60-8a4d-c7d7c91c1fff/safian_hasan_dip-45449.jpg', public_id: 'Ecommerce_Store/Profile_Pictures/55764bc0-7bb6-4c60-8a4d-c7d7c91c1fff/safian_hasan_dip-45449'},

      user_name: "Safian Hasan Dip"
    }
  },

  success: true
}

==========================
Post Review Payload:{success: true, message: 'Updated your review', review: {…}, product: {…}}

{
  message: "Updated your review"

  product: { id: "f12b37b9-bec9-4286-a26c-2d861c051f69", ratings: "5.00" }

  review: {
    comment: "wow"

    rating: "5.00"

    review_id: "d312a891-2705-48a7-aa66-eabe79a23a89"

    reviewer: {
      user_id: "55764bc0-7bb6-4c60-8a4d-c7d7c91c1fff",

      user_image: {url: 'https://res.cloudinary.com/df4biggtk/image/upload/…4c60-8a4d-c7d7c91c1fff/safian_hasan_dip-45449.jpg', public_id: 'Ecommerce_Store/Profile_Pictures/55764bc0-7bb6-4c60-8a4d-c7d7c91c1fff/safian_hasan_dip-45449'},

      user_name: "Safian Hasan Dip"
    }
  },

  success: true
}

*/

/* This is Redux Toolkit (Immer) logic.

    const existingReviewIndex = state.productReviews.findIndex(
      (review) => review.reviewer?.user_id === newReview.user_id
    );

    state.productReviews[existingReviewIndex] = {
      ...state.productReviews[existingReviewIndex],
      rating: Number(newReview.rating),
      comment: newReview.comment,
    };

Line-by-line explanation
1️⃣ state.productReviews[existingReviewIndex] = { ... }

= state.productReviews → your reviews array in Redux
= existingReviewIndex → index of the review that already exists (found via findIndex)
= This line replaces that single review object in the array

👉 You are updating one review, not the whole array.

2️⃣ ...state.productReviews[existingReviewIndex],
    => This is the spread operator
    => It copies all existing fields of that review into the new object

Example before update:
{
  review_id: "abc123",
  rating: 3,
  comment: "Okay product",
  reviewer: {
    user_id: "u1",
    user_name: "Dip",
    user_image: "/avatar.png"
  },
  created_at: "2025-01-01"
}

After spreading:
{
  review_id: "abc123",
  rating: 3,
  comment: "Okay product",
  reviewer: {...},
  created_at: "2025-01-01"
}

✅ This prevents you from accidentally deleting fields like review_id, reviewer, etc.

3️⃣ rating: Number(newReview.rating),
  => Overrides the old rating
  => Number() ensures it’s a number, not a string

Example: "5" → 5

This is important because:

= UI star logic depends on numbers
= PostgreSQL returns numbers but APIs sometimes send strings

4️⃣ comment: newReview.comment,

= Overrides the old comment with the new one
= Keeps everything else unchanged

What Redux Toolkit (Immer) is doing for you

Normally in Redux you’d have to do:

    return {
      ...state,
      productReviews: state.productReviews.map(...)
    };


But Redux Toolkit uses Immer, so this:

    state.productReviews[index] = updatedObject;

is:

✅ SAFE
✅ IMMUTABLE internally
✅ RECOMMENDED

Why this pattern is GOOD

✔ Updates only the changed review
✔ Keeps reviewer info intact
✔ Avoids full array replacement
✔ Prevents UI flicker
✔ Clean and readable

Final mental model

“Take the existing review → copy everything → update only rating & comment → put it back in the same array position.”

*/

/* // array index start from 0, if not found return -1
    if (existingReviewIndex !== -1) {
      // Update existing review
      state.productReviews[existingReviewIndex].rating = Number(
        newReview.rating
      );
      state.productReviews[existingReviewIndex].comment = newReview.comment;
    } else {
      state.productReviews.unshift({
        ...newReview,
        reviewer: {
          user_id: newReview.user_id,
          name: newReview.reviewer_name,
        },
      });
    }
*/

/* return { reviewId, ...res.data };
res.data from backend might be like:
  {
    product: { id: "123", ratings: 4 },
    topRatedProducts: [...],
    success: true
  }

...res.data spreads all those keys into the new object. So the returned object becomes:
  {
    reviewId: "abc",
    product: { id: "123", ratings: 4 },
    topRatedProducts: [...],
    success: true
  }
✅ This makes it easy to access all fields in action.payload in the slice.
*/

/* console.log("Post Review Payload:", action.payload);

    const newReview = action.payload; // res.data.review
    const { review, product } = action.payload; // return res.data from backend - destructuring

    treat updatedProduct like a product object, treat updatedProduct like a product object
    Never overwrite an object with a primitive when Redux depends on that object
    const updatedProduct = action.payload.product.rating; // wrong - this is a number not an object

    action.payload.review used to fetch value and assigns to newReview variable
    const newReview = action.payload.review; // res.data.review - correct
    const updatedProduct = action.payload.product; // res.data.product - correct
*/

/* export const postReview = createAsyncThunk(
    "product/post-new/review",
    async ({ productId, review }, thunkAPI) => {

      const state = thunkAPI.getState();
      const authUser = state.auth.authUser;

      try {
        const res = await axiosInstance.put(
          `/product/post-new/review/${productId}`,
          review
        );

        toast.success(res.data.message);
        return { review: res.data.review, authUser };

      } catch (error) {
      }
    }
  );

  const newReview = action.payload.review;
  const authUser = action.payload.authUser;

 if (existingReviewIndex === -1) {
    state.productReviews[existingReviewIndex].rating = Number(
      newReview.rating
    );
    state.productReviews[existingReviewIndex].comment = newReview.comment;
  } else {
    state.productReviews = [
      {
        ...newReview,
        reviewer: {
          user_id: authUser?.id,
          user_name: authUser?.name,
          user_image: authUser?.avatar?.url,
        },
      },
      ...state.productReviews,
    ];
  }
*/

// =============================================================
// Fetch All Products & URLSearchParams() Object built-in js API
// =============================================================

/*  The URLSearchParams object is a built-in JavaScript API that provides utility methods to work with the query string (the part after the ?) of a URL.
    => It simplifies the process of reading, creating, and modifying URL parameters without manual string manipulation.

Key Features and Usage -
  => Parsing and Serialization: The object handles the parsing of query strings into key-value pairs and serializes the modified parameters back into an appropriately encoded string using its toString() method.

  => Manipulation Methods: It offers methods to easily interact with individual parameters, including get(), set(), append(), delete(), has(), and sort().

  => Multiple Values: The API properly supports cases where a single parameter name has multiple values (e.g., ?tag=js&tag=tricks), which can be retrieved as an array using getAll('tag').

  => Integration: It integrates well with the global URL object via its searchParams property (url.searchParams), and is often used with the Fetch API or within frontend frameworks like React.


Construction Examples
You can create a URLSearchParams object in several ways:

From a string:
    const params = new URLSearchParams('mode=night&page=2');

From the current URL's query string:
    const currentParams = new URLSearchParams(window.location.search);

From an object or iterable (like an array of pairs):
    const paramsFromObject = new URLSearchParams({ mode: 'night', page: '2' });
    const paramsFromArray = new URLSearchParams([['mode', 'night'], ['page', '2']]);


Method 	 - Description	    - Example
= get()	Returns the first value associated with a given key.	params.get('mode') // 'night'

= getAll()	Returns all values associated with a given key as an array.	params.getAll('mode') // ['night', 'day'] (if multiple exist)

= set()	Sets a value for a given key, overwriting any existing values with the same key.	params.set('page', '3')

= append()	Appends a new key-value pair, allowing multiple entries for the same key.	params.append('tag', 'js')

= delete()	Removes all key-value pairs with the given key.	params.delete('mode')

=  has()	Checks if a search parameter with the specified name exists.	params.has('mode') // true

= toString()	Returns the serialized query string.	params.toString() // 'mode=night&page=3&mode=day'


Key Functionality and Methods
The URLSearchParams object simplifies common tasks related to URL query parameters:

== get(name): Returns the first value associated with the given parameter name.

== getAll(name): Returns all values associated with a given parameter name as an array.

== set(name, value): Sets a new value for a parameter. If the parameter already exists, it updates the first instance and removes all others with the same name.

== append(name, value): Appends a new name-value pair to the existing parameters, allowing multiple values for the same key.

== has(name): Returns a boolean indicating whether a specified parameter exists.

== delete(name): Removes a specified parameter and its associated values.

== toString(): Returns the search parameters serialized as a string, correctly percent-encoded, and without the leading ?.

== sort(): Sorts all name-value pairs in-place by their names.

== Iteration: The object is iterable, allowing you to use for...of loops, keys(), values(), or entries() to process all pairs.


// Get the query string from the current URL
const queryString = window.location.search;
  == Assuming URL is https://example.com/page?product=shirt&color=blue&size=m

// Create a URLSearchParams object
const urlParams = new URLSearchParams(queryString);

// Use the methods
const product = urlParams.get('product'); // "shirt"
urlParams.set('color', 'red'); // Changes the color to red
urlParams.append('tag', 'new'); // Adds another parameter

// Convert back to a string
const newQueryString = urlParams.toString();
  == "product=shirt&color=red&size=m&tag=new"
*/

/* append() allows multiple entries for the same key & return res.data; → How does data come here?

  const res = await axiosInstance.get(`/product?${params.toString()}`);

What happens step-by-step:

Frontend sends a request
      GET /product?category=mobile&price=0-10000&page=1

Backend API receives the request
Example (Express):

  app.get("/product", async (req, res) => {
    const products = await Product.find();
    res.json({
      success: true,
      products,
      totalProducts: products.length,
    });
  });


=> Backend sends JSON response

  {
    "success": true,
    "products": [ {...}, {...} ],
    "totalProducts": 20
  }


=> Axios automatically parses JSON

  res = {
    data: {
      success: true,
      products: [...],
      totalProducts: 20
    },
    status: 200,
    headers: {...}
  }

You return only the useful part

return res.data;

So in Redux: action.payload === res.data
Example:
action.payload.products
action.payload.totalProducts

2️⃣ URLSearchParams.append() → Why and how it works
You saw this note:

=> append() allows multiple entries for the same key

Let’s explain with examples 👇

Basic example
const params = new URLSearchParams();

params.append("category", "mobile");
params.append("price", "0-10000");

params.toString();

✅ Result: category=mobile&price=0-10000

Multiple same keys (this is where append matters)
params.append("category", "mobile");
params.append("category", "laptop");

✅ Result:
    category=mobile&category=laptop
Backend receives: req.query.category // → ["mobile", "laptop"]


⚠️ If you used set() instead:

    params.set("category", "mobile");
    params.set("category", "laptop");
❌ Result:
category=laptop
(old value is overwritten)

Your code (real use case)
if (category) params.append("category", category);
if (price) params.append("price", price);
if (search) params.append("search", search);
if (ratings) params.append("ratings", ratings);
if (availability) params.append("availability", availability);
if (page) params.append("page", page);

This safely builds a dynamic query string:
  Example output: /product?category=mobile&price=0-10000&search=iphone&page=2

3️⃣ Why URLSearchParams is better than string concatenation

❌ Bad way:
      `/product?category=${category}&price=${price}&page=${page}`
Problems:
      Empty values cause bugs
      Hard to maintain
      Manual & mistakes

✅ Good way (your code):
      const params = new URLSearchParams();
      params.append("page", page);
      axios.get(`/product?${params.toString()}`);
✔ Clean
✔ Safe
✔ Scalable

🔑 Final mental model
      Backend sends JSON
      Axios puts it in res.data
      Redux stores it as action.payload
      append() builds flexible query strings
*/

/*  Let’s explain how return res.data comes and where it goes, step by step.

1️⃣ What is res here?
      = const res = await axiosInstance.get(`/product?${params.toString()}`);

axios.get() returns a response object like this:
    res = {
      data: { ... },      // ✅ backend JSON response
      status: 200,
      headers: { ... },
      config: { ... },
      request: { ... }
    }
👉 The important part is res.data

2️⃣ What is inside res.data?
      = This depends on your backend API response.
      = Example backend response (Node / Express):

      res.status(200).json({
        success: true,
        products: products,
        totalProducts: total,
        page: page,
      });

So on frontend:
    res.data = {
      success: true,
      products: [...],
      totalProducts: 120,
      page: 1
    };

3️⃣ What happens when you return res.data?
return res.data;
    = In createAsyncThunk, whatever you return becomes action.payload automatically.

So this:
    return res.data;
➡️ becomes:
    action.payload = res.data;
4️⃣ Where does action.payload go?
    It goes into your Redux slice reducer:

      builder.addCase(fetchAllProducts.fulfilled, (state, action) => {
        state.products = action.payload.products;
        state.totalProducts = action.payload.totalProducts;
      });
Here:
  action.payload === res.data

5️⃣ Full flow (simple diagram)
    Backend
      ↓
    res.json({ products, totalProducts })
      ↓
    axios response
      ↓
    res.data
      ↓
    return res.data
      ↓
    Redux action.payload
      ↓
    slice reducer updates state
      ↓
    UI re-renders

6️⃣ Why not return res directly?

❌ Bad: return res;
This includes headers, config, request (unnecessary junk).

✅ Good (best practice):
return res.data;
Only return actual API data.

7️⃣ How to debug and SEE the data

Add this temporarily:
console.log("API DATA:", res.data);

Or in reducer:
builder.addCase(fetchAllProducts.fulfilled, (state, action) => {
  console.log("PAYLOAD:", action.payload);
});

✅ Summary (one line)
    return res.data → becomes action.payload → used in reducer → stored in Redux state → shown in UI
*/

/*  createAsyncThunk definition
export const fetchAllProducts = createAsyncThunk(

You are creating an async Redux action using Redux Toolkit.
fetchAllProducts is the action name you will dispatch from components.

This thunk handles async logic (API call) and automatically creates:
pending
fulfilled
rejected actions

2️⃣ Action type string
"product/fetchAll",

This is the action type prefix
Redux will generate:
    product/fetchAll/pending
    product/fetchAll/fulfilled
    product/fetchAll/rejected
Helpful for debugging and reducer matching.

3️⃣ Function parameters (filters with defaults)
async (
  {
    availability = "",
    price = "0-10000",
    category = "",
    ratings = "",
    search = "",
    page = 1,
  },
  thunkAPI
) => {

What’s happening here?
The first argument is an object of filters passed when dispatching.
Default values are assigned if nothing is provided.

Example dispatch:
dispatch(fetchAllProducts({ category: "laptop", page: 2 }));

Defaults explained:
Field	                   Purpose
availability	           In stock / out of stock
price	                   Price range (min-max)
category	               Product category
ratings	                 Minimum rating
search	                 Search keyword
page	                   Pagination

4️⃣ thunkAPI
thunkAPI
Gives access to Redux helpers:
dispatch
getState
rejectWithValue
You use it later to handle errors properly.

5️⃣ Try block (safe API call)
try {
Wraps the API call to catch errors cleanly.
Prevents app crashes.

6️⃣ Create URL query parameters
const params = new URLSearchParams();

URLSearchParams helps build query strings safely.
Automatically encodes values (spaces, symbols, etc).

7️⃣ Conditionally append filters
if (category) params.append("category", category);

Adds category only if it exists.
Prevents URLs like category= (clean URL).

Same logic applies to all below:
if (price) params.append("price", price);
if (search) params.append("search", search);
if (ratings) params.append("ratings", ratings);
if (availability) params.append("availability", availability);
if (page) params.append("page", page);

Resulting URL example: /product?category=laptop&price=0-5000&page=2

8️⃣ API request
const res = await axiosInstance.get(
  `/product?${params.toString()}`
);

Sends a GET request to your backend.
  = params.toString() converts filters into a query string.
Uses your configured Axios instance (with base URL, cookies, headers, etc).
9️⃣ Return data (success case)
return res.data; // action.payload


This becomes action.payload in: fulfilled reducer
  = Example: state.products = action.payload.products;

🔴 10️⃣ Error handling
} catch (error) {
Catches network or backend errors.
11️⃣ Reject with custom error message
return thunkAPI.rejectWithValue(
  error.response.data.message || "Failed to fetch products."
);

Why this is important:
Sends a custom error message to Redux.
Available in:
action.payload // inside rejected case
Example reducer usage: state.error = action.payload;

✅ Summary (In one view)
    ✔ Builds clean URLs with optional filters
    ✔ Handles loading, success, and error states automatically
    ✔ Safe, scalable, and professional Redux Toolkit pattern
    ✔ Perfect for pagination + filtering APIs
*/

// ====================================================
// Fetch Single Products with product details & reviews
// ====================================================

/*  Your reducer code -
  .addCase(fetchProductDetails.fulfilled, (state, action) => {
    state.loading = false;
    state.productDetails = action.payload;
    state.productDetails = action.payload.reviews; // res.data.product.reviews
  })

  Where do reviews come from?
    => They come from the API response returned inside your fetchProductDetails async thunk.
    action.payload           // whole product
    action.payload.reviews   // reviews array

    If your thunk returns res.data = return res.data;
    Then reviews would be here: action.payload.product.reviews
    NOT: action.payload.reviews ❌

4️⃣ Problem in your reducer ❌
You are overwriting productDetails:
  state.productDetails = action.payload;
  state.productDetails = action.payload.reviews;
Only the second line survives.

So finally: state.productDetails === reviewsArray

  Final result structure (what frontend receives)
  {
    "id": 10,
    "name": "iPhone",
    "price": 1200,
    "reviews": [
      {
        "Review Id": 1,
        "Rating": 5,
        "Comment": "Excellent",
        "Reviewer": {
          "User Id": 2,
          "User Name": "Alex",
          "User Image": "alex.png"
        }
      }
    ]
  }

5️⃣ Correct & clean way ✅
Option 1: Store full product + reviews inside it (recommended)
  .addCase(fetchProductDetails.fulfilled, (state, action) => {
    state.loading = false;
    state.productDetails = action.payload; // contains reviews inside
  })

Then access reviews like: state.productDetails.reviews

How to use reviews in React:
  Access from Redux store

    const { productDetails, loading } = useSelector(
      (state) => state.product
    );

const reviews = productDetails?.reviews;

Render safely -

  {reviews?.length > 0 ? (
    reviews.map((review) => (
      <div key={review.reviewId}>
        <p>{review.comment}</p>
        <p>⭐ {review.rating}</p>
        <small>{review.reviewer.userName}</small>
      </div>
    ))
  ) : (
    <p>No reviews yet</p>
  )}

  Key rule to remember 🔑
    = Reducers update state, they don’t “call” properties
    = If there is no = sign, Redux state does not change.

Option 2: Store reviews separately
  .addCase(fetchProductDetails.fulfilled, (state, action) => {
    state.loading = false;
    state.productDetails = action.payload;
    state.reviews = action.payload.reviews;
  })

6️⃣ Quick rule to remember 🧠
Reviews do NOT magically appear
They come from your backend response → thunk return → action.payload
*/

/*  What this query is doing (big picture)
    👉 One product row
    👉 All its reviews combined into ONE array
    👉 That array is returned as a column named reviews

So your backend finally sends something like: product.reviews   // ← comes from this SQL

Line-by-line explanation
1️⃣
    SELECT p.*,
Selects all columns from the product table (p)
Example:
  {
    "id": 5,
    "name": "Laptop",
    "price": 850
  }

2️⃣
COALESCE(
COALESCE(a, b) means:
“If a is NULL, return b”

Used here so:
If a product has no reviews
You still get an empty array [], not null

3️⃣
json_agg(
json_agg() = merge multiple rows into a JSON array

So instead of:
    Review 1
    Review 2
    Review 3

You get: [ {...}, {...}, {...} ]

4️⃣
json_build_object(
Builds one review object
Inside each review object 👇

5️⃣ Review fields
'Review Id', r.id,
'Rating', r.rating,
'Comment', r.comment,

Each review becomes:
{
  "Review Id": 1,
  "Rating": 5,
  "Comment": "Awesome product"
}

6️⃣ Nested reviewer (user) info
'Reviewer', json_build_object(
  'User Id', u.id,
  'User Name', u.name,
  'User Image', u.avatar
)

This nests user info inside the review:
{
  "Reviewer": {
    "User Id": 3,
    "User Name": "Dip",
    "User Image": "avatar.png"
  }
}

7️⃣ FILTER (important 🔥)
) FILTER (WHERE r.id IS NOT NULL),

  = Prevents fake review objects when no review exists

Without this, you’d get: [ null ]
With it, you get: []

8️⃣ Final fallback
'[]'
) AS reviews

If no reviews at all, return: "reviews": []

Final result structure (what frontend receives)
{
  "id": 10,
  "name": "iPhone",
  "price": 1200,
  "reviews": [
    {
      "Review Id": 1,
      "Rating": 5,
      "Comment": "Excellent",
      "Reviewer": {
        "User Id": 2,
        "User Name": "Alex",
        "User Image": "alex.png"
      }
    }
  ]
}

Why your Redux gets action.payload.reviews

Because:

SQL creates a column named reviews
Backend returns that product row
Thunk returns res.data.product

Redux receives: action.payload.reviews

Small improvement suggestion ⚡
Use camelCase keys (better for JS):

'reviewId', r.id,
'rating', r.rating,
'comment', r.comment,
'reviewer', json_build_object(
  'userId', u.id,
  'userName', u.name,
  'userImage', u.avatar
)
*/

/* Your current reducer ❌
.addCase(fetchProductDetails.fulfilled, (state, action) => {
  state.loading = false;
  state.productDetails = action.payload;
  state.productDetails = action.payload.reviews; // ❌
})

What actually happens (step-by-step)
Suppose backend returns:
{
  "id": 10,
  "name": "Phone",
  "price": 500,
  "reviews": [
    { "rating": 5, "comment": "Good" }
  ]
}

Step 1
state.productDetails = action.payload;

state.productDetails = {
  id: 10,
  name: "Phone",
  price: 500,
  reviews: [ ... ]
};

Step 2 ❌
state.productDetails = action.payload.reviews;

state.productDetails = [
  { "rating": 5, "comment": "Good" }
];

🔥 The product object is LOST

The REAL problems caused 🚨
❌ 1. Product data disappears

You can no longer access:
productDetails.name
productDetails.price
productDetails.id
Because productDetails is now an array, not an object.

❌ 2. UI will break
If your UI does:
<h1>{productDetails.name}</h1>

You get: Cannot read properties of undefined

❌ 3. State meaning is destroyed

productDetails should mean product info,
but now it means reviews list.

This causes:
Confusing code
Bugs later
Hard to maintain state

❌ 4. Redux DevTools confusion
In DevTools you’ll see:

productDetails: [ {rating: 5} ]

But you expect: productDetails: { id, name, price, reviews }

Correct ways (choose ONE) ✅
✅ Option 1 (BEST): Keep single state
state.productDetails = action.payload;
    = Use reviews like: state.productDetails.reviews

✅ Option 2: Separate states
state.productDetails = action.payload;
state.reviews = action.payload.reviews;

Golden rule 🧠

One state variable = one meaning

❌ Don’t reuse the same state for different data types
(object → array)

Quick summary
Your code	Result
Same state for both	❌ Product data lost
Separate or nested	✅ Clean & safe
*/

// ============
// AI Searching
// ============

/* axiosInstance.post("/product/ai-search", userPrompt); ❌

But your backend expects:
  => const { userPrompt } = req.body;
So req.body.userPrompt === undefined
➡️ backend throws "Provide a valid prompt."

✅ FIX: Send an object
    => axiosInstance.post("/product/ai-search", { userPrompt });
✅ This alone fixes “Provide a valid prompt”

❌ ISSUE 2: Unsafe error handling (can crash)
If error.response is undefined (network / 429 / CORS), this will crash:
    => toast.error(error.response.data.message);
*/
