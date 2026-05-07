import { X, LogOut, Upload, Eye, EyeOff, LayoutDashboard } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  logout,
  updatePassword,
  updateProfile,
} from "../../store/slices/authSlice";
import { toggleAuthPopup } from "../../store/slices/popupSlice";
import { DASHBOARD_URL } from "../../config/dashboardUrl";

const ProfilePanel = () => {
  const dispatch = useDispatch();

  // ==============================
  // Popup and authentication state
  // ==============================
  const { isAuthPopupOpen } = useSelector((state) => state.popup);
  const { authUser, isUpdatingProfile, isUpdatingPassword } = useSelector(
    (state) => state.auth,
  );

  // =============================
  // Sync UI with logged user data
  // =============================
  useEffect(() => {
    if (authUser) {
      setName(authUser.name || "");
      setEmail(authUser.email || "");
    }
  }, [authUser]);

  // ==============
  // Profile fields
  // ==============
  const [name, setName] = useState(authUser?.name || "");
  const [email, setEmail] = useState(authUser?.email || "");
  const [avatar, setAvatar] = useState(null); // actual file
  const [avatarPreview, setAvatarPreview] = useState(""); // blob preview URL
  const [avatarError, setAvatarError] = useState("");

  const MAX_IMAGE_SIZE = 200 * 1024; // 200KB
  const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

  // ======================
  // Avatar Upload & Change
  // ======================
  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // ===== Validate Format =====
    if (!ALLOWED_TYPES.includes(file.type)) {
      setAvatarError("Only JPG, PNG, or WEBP images are allowed.");
      return;
    }

    // ===== Validate Size =====
    if (file.size > MAX_IMAGE_SIZE) {
      setAvatarError("Image size must be less than 200KB.");
      return;
    }

    // ===== Reset error =====
    setAvatarError("");

    // ===== Actual File =====
    setAvatar(file);
    setAvatarPreview(URL.createObjectURL(file));
  };

  useEffect(() => {
    return () => {
      if (avatarPreview?.startsWith("blob:")) {
        URL.revokeObjectURL(avatarPreview);
      }
    };
  }, [avatarPreview]);

  // ====================================
  // Update profile (name, email, avatar)
  // ====================================
  const handleUpdateProfile = () => {
    const formData = new FormData();

    formData.append("name", name);
    formData.append("email", email);

    if (avatar) {
      formData.append("avatar", avatar);
    }

    dispatch(updateProfile(formData));
  };

  // ===============
  // Password fields
  // ===============
  const [showPassword, setShowPassword] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  // ===============
  // Update password
  // ===============
  const handleUpdatePassword = () => {
    const formData = new FormData();

    // Append fields
    formData.append("currentPassword", currentPassword);
    formData.append("newPassword", newPassword);
    formData.append("confirmNewPassword", confirmNewPassword);

    dispatch(updatePassword(formData));
  };

  // ============
  // Log out user
  // ============
  const handleLogout = () => {
    dispatch(logout());
  };

  // ========================
  // Create a greeting helper
  // ========================
  const getGreeting = () => {
    const hour = new Date().getHours(); // 0–23

    if (hour >= 4 && hour < 12) {
      return "Good Morning";
    }

    if (hour >= 12 && hour < 18) {
      return "Good Afternoon";
    }

    if (hour >= 18 && hour < 22) {
      return "Good Evening";
    }

    return "Good Night"; // 10 PM – 4 AM
  };

  // Get user’s first name safely
  const firstName = authUser?.name?.split(" ")[0];

  // Typing State
  const [typedText, setTypedText] = useState("");
  const [showGreeting, setShowGreeting] = useState(false);

  // ===================
  // Typing Effect Logic
  // ===================
  useEffect(() => {
    if (!firstName) return;

    const greeting = `${getGreeting()}, ${firstName}`;
    let index = 0;

    setTypedText("");
    setShowGreeting(false);

    // Fade-in delay
    const fadeTimer = setTimeout(() => {
      setShowGreeting(true);
    }, 300); // fade starts after 300ms

    // Typing starts after fade
    const typingTimer = setTimeout(() => {
      const interval = setInterval(() => {
        setTypedText(greeting.slice(0, index + 1));
        index++;

        if (index === greeting.length) {
          clearInterval(interval);
        }
      }, 55); // typing speed

      return () => clearInterval(interval);
    }, 600); // typing delay after fade

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(typingTimer);
    };
  }, [firstName]);

  // If popup closed or user not logged in → don't render panel
  if (!isAuthPopupOpen || !authUser) return null;

  return (
    <>
      {/* Overlay */}
      <div
        onClick={() => dispatch(toggleAuthPopup())}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
      />

      {/* Profile Panel */}
      <div className="fixed right-0 top-0 h-full w-80 sm:w-96 z-50 glass-panel animate-slide-in-right overflow-y-auto scrollbar-hide">
        {/* <div className="sticky top-0 z-10 flex items-center justify-between p-6 border-b border-[hsla(var(--glass-border))] bg-background/80 backdrop-blur-md">
          <h2 className="text-xl font-semibold text-primary">Profile</h2> */}

        {/* Header & Close Icon Button */}
        <div className="flex items-center justify-between py-4 sm:py-6 border-b border-[hsla(var(--glass-border))]">
          <h2
            className={`text-xl font-semibold bg-gradient-to-tr from-lime-400 via-orange-500 to-lime-500 bg-clip-text text-transparent animate-gradient-fade ${
              showGreeting ? "opacity-100" : "opacity-0"
            }`}
          >
            {typedText}
          </h2>

          <button
            onClick={() => dispatch(toggleAuthPopup())}
            className="p-2 rounded-lg glass-card hover:glow-on-hover animate-smooth"
          >
            <X className="w-5 h-5 text-primary hover:rotate-180 hover:scale-105 hover:active:scale-95 transition-transform duration-200" />
          </button>
        </div>

        <div className="p-2 sm:p-4 md:p-6">
          {/* Avatar & Basic Info */}
          <div className="text-center mt-6 sm:mt-4 md:mt-2 mb-6">
            <img
              src={authUser?.avatar?.url || "/avatar-holder.avif"}
              alt={authUser?.name}
              className="object-cover w-24 h-24 rounded-full mx-auto mb-4 border-2 border-primary shadow-xl"
            />

            <h3 className="text-lg font-semibold text-foreground">
              {authUser?.name}
            </h3>
            <p className="text-muted-foreground">{authUser?.email}</p>
          </div>

          {/* Profile Update UI */}
          {authUser && (
            <div className="space-y-4 mb-8">
              <h3 className="text-lg font-semibold text-primary">
                Update Profile
              </h3>

              {/* Name */}
              <input
                type="text"
                placeholder="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-2 rounded border border-border bg-secondary text-foreground"
              />

              {/* Email */}
              <input
                type="text"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2 rounded border border-border bg-secondary text-foreground"
              />

              {/* Avatar */}
              <div className="space-y-2.5">
                <label className="flex items-center gap-3 text-sm text-muted-foreground cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    className="hidden"
                  />

                  {avatar ? (
                    <div className="flex items-center gap-3">
                      <img
                        src={avatarPreview}
                        alt={name}
                        className="w-14 h-14 rounded-full object-cover shadow-md hover:shadow-xl hover:scale-105 hover:active:scale-95 transition-transform duration-200 ease-in-out"
                      />
                      <p className="text-primary text-sm font-bold">
                        Click to change
                      </p>
                    </div>
                  ) : (
                    <div className="flex items-center gap-3">
                      <div className="bg-gray-700 p-3 rounded-full shadow-md hover:shadow-xl hover:scale-105 hover:active:scale-95 transition-transform duration-200">
                        <Upload className="w-6 h-6 text-gray-400" />
                      </div>
                      <p className="text-gray-300 text-sm font-bold">
                        Click to upload
                      </p>
                    </div>
                  )}
                </label>

                {/* Validation message */}
                {avatarError ? (
                  <p className="bg-primary-foreground backdrop-blur-sm text-red-500 text-sm text-center font-semibold p-2 rounded">
                    {avatarError}
                  </p>
                ) : (
                  <p className="text-xs font-semibold text-destructive-foreground flex items-center gap-2">
                    JPG, PNG, or WEBP{" "}
                    <span className="w-1.5 h-1.5 rounded-full bg-destructive-foreground/60" />{" "}
                    Max size 200KB
                  </p>
                )}
              </div>

              {/* Sava button */}
              <button
                onClick={handleUpdateProfile}
                className="flex items-center justify-center space-x-3 p-3 rounded-lg glass-card hover:glow-on-hover animate-smooth group w-full"
              >
                {isUpdatingProfile ? (
                  <>
                    <div
                      className={`w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin`}
                    />
                    <span>Updating Profile....</span>
                  </>
                ) : (
                  "Save Changes"
                )}
              </button>
            </div>
          )}

          {/* Update Password Form */}
          <div className="space-y-4 mb-8">
            <h3 className="text-lg font-semibold text-primary">
              Update Password
            </h3>

            {/* Current Password */}
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Current Password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full p-2 rounded border border-border bg-secondary text-foreground"
            />

            {/* New Password */}
            <input
              type={showPassword ? "text" : "password"}
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full p-2 rounded border border-border bg-secondary text-foreground"
            />

            {/* Confirm Password */}
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Confirm Password"
              value={confirmNewPassword}
              onChange={(e) => setConfirmNewPassword(e.target.value)}
              className="w-full p-2 rounded border border-border bg-secondary text-foreground"
            />

            {/* Password Show Button */}
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="text-sm font-semibold text-muted-foreground flex items-center gap-1"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4 text-primary" />
              ) : (
                <Eye className="w-4 h-4 text-primary" />
              )}
              {showPassword ? "Hide" : "Show"} Password
            </button>

            {/* Update Password Button */}
            <button
              onClick={handleUpdatePassword}
              className="flex items-center justify-center space-x-3 p-3 rounded-lg glass-card hover:glow-on-hover animate-smooth group w-full"
            >
              {isUpdatingPassword ? (
                <>
                  <div
                    className={`w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin`}
                  />
                  <span>Updating Password...</span>
                </>
              ) : (
                "Update Password"
              )}
            </button>
          </div>

          {/* Admin Dashboard Button */}
          {authUser?.role?.toLowerCase() === "admin" && (
            <a
              // href={import.meta.env.VITE_DASHBOARD_URL}
              href={DASHBOARD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-3 p-3 rounded-lg glass-card hover:glow-on-hover text-lime-400 dark:text-white"
            >
              <LayoutDashboard className="w-5 h-5" />
              <span>Go to Dashboard</span>
            </a>
          )}

          {/* {authUser?.role?.toLowerCase() === "admin" && (
            <button
              onClick={() =>
                (window.location.href =
                  "https://deep-store-dashboard.netlify.app")
              }
              onClick={() => (window.location.href = DASHBOARD_URL)}
              className="flex items-center space-x-3 p-3 rounded-lg glass-card hover:glow-on-hover text-primary group w-full"
            >
              <LayoutDashboard className="w-5 h-5" />
              <span>Go to Dashboard</span>
            </button>
          )} */}

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="my-6 flex items-center space-x-3 p-3 rounded-lg glass-card hover:glow-on-hover text-destructive hover:text-destructive-foreground group w-full"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default ProfilePanel;

/* const [profile, setProfile] = useState({
      name: authUser?.name || "",
      email: authUser?.email || "",
      avatar: null,
    });

    const handleChange = (e) => {
      const { name, value, files } = e.target;

      setProfile((prev) => ({
          ...prev,
          [name]: files ? files[0] : value,
      }));
    };

    <input
      type="text"
      name="name"
      placeholder="Full name"
      value={profile.name}
      onChange={handleChange}
    />
*/

// ==============
// Upload Picture
// ==============
/*  <label className="flex items-center text-sm text-muted-foreground gap-2 cursor-pointer">
      <Upload className="w-4 h-4 text-primary" />
      <span>Upload Avatar</span>
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setAvatar(e.target.files[0])}
        className="hidden"
      />
    </label>


  <label className="flex items-center text-sm text-muted-foreground gap-2 cursor-pointer">
    <input
      type="file"
      accept="image/*"
      onChange={handleAvatarChange}
      className="hidden"
    />

    <img
      src={avatarPreview}
      alt="Avatar Preview"
      className="w-8 h-8 rounded-full object-cover shadow-md hover:scale-105 transition"
    />

    <p className="text-sm text-primary">
      {avatar ? "Change Avatar" : "Upload Avatar"}
    </p>
  </label>
*/

/*  formData.append("name", profile.name);

"name" is the FIELD KEY (property name)
profile.name is the FIELD VALUE

= So this line means:
  “Send a field called name with this value”

Think of FormData like an HTML form
  <input name="name" value="John Doe" />
  <input name="email" value="john@email.com" />

When the form submits, the server receives:
  {
    "name": "John Doe",
    "email": "john@email.com"
  }
FormData does the same thing, but programmatically.

How the backend reads it
Frontend sends:
formData.append("name", profile.name);
formData.append("email", profile.email);
formData.append("avatar", file);

Backend (Express example):
req.body.name     // "John Doe"
req.body.email    // "john@email.com"
req.file          // avatar image
So "name" must match what your backend expects.

Important Rule
The key "name":
  ✔ Is NOT random
  ✔ Is NOT React related
  ✔ Is NOT a variable name
It must match the API field name

Wrong (backend expects name)
formData.append("fullName", profile.name);

Backend:
  req.body.name // undefined

Correct
formData.append("name", profile.name);

Backend:
  req.body.name // "John Doe"

File Example (Avatar)
formData.append("avatar", profile.avatar);

Backend:
  req.file // image file

If backend uses:
  upload.single("avatar")
Then "avatar" must match exactly.

Summary (Simple Words)
  Part	           Meaning
  "name"	         Field key (API expects this)
  profile.name	   Actual value
  FormData	       Sends data like a form

  => Key must match backend	Otherwise data is lost

Easy Memory Trick
  FormData key = input name attribute
*/
