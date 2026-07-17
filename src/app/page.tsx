import { DashboardPage } from "@/components/dashboard/dashboard-page";
import { PasswordGate } from "@/components/dashboard/password-gate";

export default function HomePage() {
  return (
    <PasswordGate>
      <DashboardPage />
    </PasswordGate>
  );
}
