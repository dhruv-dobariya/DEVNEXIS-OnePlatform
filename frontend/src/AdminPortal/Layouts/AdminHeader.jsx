
import { Menu, Bell, UserCircle } from "lucide-react";

const AdminHeader = ({ setOpen }) => {
  return (
    <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-4 md:px-8">

      <div className="flex items-center gap-4">

        <button
          onClick={() => setOpen(true)}
          className="lg:hidden"
        >
          <Menu size={24} />
        </button>

        <div>
          <h2 className="font-semibold text-gray-800">
            Admin Panel
          </h2>
          <p className="text-xs text-gray-500">
            Welcome to DEVNEXIS
          </p>
        </div>

      </div>

      <div className="flex items-center gap-5">

        <button className="text-gray-600">
          <Bell size={21} />
        </button>

        <div className="flex items-center gap-2">
          <UserCircle size={30} className="text-blue-600" />

          <div className="hidden sm:block">
            <p className="text-sm font-semibold">
              Admin
            </p>
            <p className="text-xs text-gray-500">
              Administrator
            </p>
          </div>
        </div>

      </div>

    </header>
  );
};

export default AdminHeader;

