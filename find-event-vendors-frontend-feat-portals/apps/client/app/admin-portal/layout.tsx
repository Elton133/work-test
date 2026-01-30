import { ReactNode } from "react";
import AdminPortalLayout from "../../components/AdminPortalLayout";

export default function Layout({ children }: { children: ReactNode }) {
  return <AdminPortalLayout>{children}</AdminPortalLayout>;
}

