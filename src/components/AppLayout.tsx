import { Outlet } from "react-router-dom";
import { AppNavbar } from "./AppNavbar";
import { DemoBanner } from "./DemoBanner";
import { CustomCursor } from "./CustomCursor";

export function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col noise">
      <CustomCursor />
      <DemoBanner />
      <AppNavbar />
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
