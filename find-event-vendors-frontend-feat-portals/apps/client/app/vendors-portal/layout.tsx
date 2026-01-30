import { ReactNode } from "react";
import VendorsPortalLayout from "../../components/VendorsPortalLayout";

export default function Layout({ children }: { children: ReactNode }) {
  return <VendorsPortalLayout>{children}</VendorsPortalLayout>;
}
