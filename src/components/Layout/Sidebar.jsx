import {
  X,
  Home,
  Package,
  Info,
  HelpCircle,
  ShoppingCart,
  List,
  Phone,
  BookOpen,
  Crown,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleSidebar } from "../../store/slices/popupSlice";

const Sidebar = () => {
  const dispatch = useDispatch();

  const { authUser } = useSelector((state) => state.auth);
  const { isSidebarOpen } = useSelector((state) => state.popup);
  //console.log("The sidebar is open: ", isSidebarOpen);

  // If popup closed → don't render sidebar
  if (!isSidebarOpen) return null;

  const menuItems = [
    { name: "Home", icon: Home, path: "/" },
    { name: "Products", icon: Package, path: "/products" },
    { name: "Blogs", icon: BookOpen, path: "/blogs" },
    { name: "Team Members", icon: Crown, path: "/team-members" },
    // { name: "Team Members", icon: UsersRound, path: "/team-members" },
    { name: "About", icon: Info, path: "/about" },
    { name: "FAQ", icon: HelpCircle, path: "/faq" },
    { name: "Contact", icon: Phone, path: "/contact" },
    { name: "Cart", icon: ShoppingCart, path: "/cart" },
    authUser && { name: "My Orders", icon: List, path: "/orders" },
  ];

  return (
    <>
      {/* Overlay and here onclick add for anytime close sidebar without click X */}
      {/* <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40" /> */}
      <div
        onClick={() => dispatch(toggleSidebar())}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
      />

      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-full w-80 z-50 glass-panel animate-slide-in-left">
        <div className="flex items-center justify-between py-4 sm:py-6 border-b border-[hsla(var(--glass-border))]">
          <h2 className="text-xl font-semibold text-secondary-foreground dark:text-primary">
            Menu
          </h2>

          <button
            onClick={() => dispatch(toggleSidebar())}
            className="p-2 rounded-lg glass-card hover:glow-on-hover animate-smooth"
          >
            <X className="w-5 h-5 text-secondary-foreground dark:text-primary hover:rotate-180 hover:scale-105 hover:active:scale-95 transition-all duration-200" />
          </button>
        </div>

        {/* Menu Items */}
        <nav className="p-6">
          <ul className="space-y-2">
            {menuItems.filter(Boolean).map((item) => {
              return (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    onClick={() => dispatch(toggleSidebar())}
                    className="group flex items-center p-3 space-x-3 rounded-lg glass-card hover:glow-on-hover animate-smooth text-foreground hover:text-primary-foreground dark:hover:text-muted-foreground"
                  >
                    <item.icon className="w-5 h-5 group-hover:text-primary-foreground dark:group-hover:text-muted-foreground" />
                    <span className="font-medium">{item.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </>
  );
};

export default Sidebar;

/* Why use filter(Boolean)?
Because sometimes your menuItems array might contain:
        null
        undefined
        false
        "" (empty string)
        or any accidentally missing item

React will throw errors if you try to render:
null.name
undefined.path


So:
menuItems.filter(Boolean)
automatically removes anything that is not a real object.

Example:
const menuItems = [
  { name: "Home", path: "/" },
  null,
  undefined,
  { name: "About", path: "/about" },
];

After filtering:
    [
      { name: "Home", path: "/" },
      { name: "About", path: "/about" }
    ]

🧠 Why is this useful?
Because many devs build the menu array dynamically:

    const menuItems = [
      showAdmin && { name: "Admin", path: "/admin" },
      { name: "Home", path: "/" },
    ];

If showAdmin === false, then the array becomes:
          [ false, { name: "Home", path: "/" } ]
          = filter(Boolean) removes the false.

filter(Boolean) is used to:
          ✔ Prevent errors
          ✔ Clean the menu array automatically
          ✔ Make conditional menu items safe
*/
