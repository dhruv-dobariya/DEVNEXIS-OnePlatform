import { Menu, Bell, UserCircle } from "lucide-react";

const OwnerHeader = ({ onMenuClick }) => {
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b bg-white px-4 sm:px-8">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
        >
          <Menu size={23} />
        </button>

        <div>
          <h2 className="text-lg font-bold text-slate-800">
            Owner Control Panel
          </h2>
          <p className="hidden text-xs text-slate-500 sm:block">
            DEVNEXIS OnePlatform
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative rounded-full p-2 text-slate-600">
          <Bell size={21} />
          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
        </button>

        <div className="flex items-center gap-2 border-l pl-4">
          <UserCircle size={34} className="text-blue-600" />

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-800">Owner</p>
            <p className="text-xs text-slate-500">Super Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default OwnerHeader;