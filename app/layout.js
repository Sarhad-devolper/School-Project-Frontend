import "./globals.css";
import Sidebar from "./components/Sidebar";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: "School System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* <body
        className="
          min-h-screen flex
          bg-gray-100 dark:bg-gray-900
          text-black dark:text-white
        "
      > */}
      <body className="flex bg-gray-100">
        {/* SIDEBAR */}
        <Sidebar />

        {/* MAIN CONTENT */}
        <div
          className="
            flex-1 p-4 sm:p-6
            transition-all duration-300
          "
        >
          {children}
        </div>

        {/* TOAST */}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
