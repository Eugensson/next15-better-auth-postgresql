import { redirect } from "next/navigation";

import { getServerSession } from "@/lib/get-session";

const AuthLayout = async ({ children }: { children: React.ReactNode }) => {
  const session = await getServerSession();
  const user = session?.user;

  if (user) redirect("/dashboard");

  return <>{children}</>;
};

export default AuthLayout;
