"use client";

import { toast } from "sonner";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { LoadingButton } from "@/components/loading-button";

import { authClient } from "@/lib/auth-client";

export const LogoutEverywhereButton = () => {
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleLogoutEverywhere = async () => {
    setLoading(true);

    const { error } = await authClient.revokeSessions();

    setLoading(false);

    if (error) {
      toast.error(error.message || "Failed to log out everywhere");
    } else {
      toast.success("Logged out from all devices");
      router.push("/sign-in");
    }
  };

  return (
    <LoadingButton
      variant="destructive"
      onClick={handleLogoutEverywhere}
      loading={loading}
      className="w-full"
    >
      Log out everywhere
    </LoadingButton>
  );
};
