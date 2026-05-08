import "@testing-library/jest-dom/vitest";

// ===== MOCK AXIOS =====
// vi.mock("../lib/axios", () => ({
//     axiosInstance: {
//         get: vi.fn(),
//     },
// }));

// ===== MOCK LOTTIE =====
// vi.mock("lottie-react", () => ({}));

// ===== MOCK ROUTER =====
// vi.mock("react-router-dom", async () => {
//     const actual = await vi.importActual("react-router-dom");
//     return {
//         ...actual,
//         useNavigate: () => mockNavigate,
//     };
// });

// ===== MOCK TOAST =====
// vi.mock("react-hot-toast", () => ({
//     toast: {
//         success: vi.fn(),
//         error: vi.fn(),
//     },
// }));

// ===== MOCK REDUX =====
// vi.mock("react-redux", async () => {
//     const actual = await vi.importActual("react-redux");
//     return {
//         ...actual,
//         useDispatch: () => vi.fn(),
//         useSelector: () => vi.fn(),
//     };
// });

// ===== MOCK REACT-HOOK-FORM =====
// vi.mock("react-hook-form", async () => {
//     const actual = await vi.importActual("react-hook-form");
//     return {
//         ...actual,
//         useForm: () => vi.fn(),
//     };
// });
