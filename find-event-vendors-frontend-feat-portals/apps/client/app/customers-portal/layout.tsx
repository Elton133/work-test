import { ReactNode } from "react";
import CustomersPortalLayout from "../../components/CustomersPortalLayout";

export default function Layout({ children }: { children: ReactNode }) {
  return <CustomersPortalLayout>{children}</CustomersPortalLayout>;
}

