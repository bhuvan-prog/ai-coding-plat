import { Outlet } from "react-router-dom";
import AuthHero from "../components/auth/AuthHero";

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-[#030605] flex">
      <AuthHero />
      <div className="flex-1 flex items-center justify-center relative px-6 py-14">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-emerald-600/8 blur-[120px] rounded-full pointer-events-none" />
        <div className="relative w-full max-w-[380px]">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
