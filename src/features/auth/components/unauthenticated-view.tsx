"use client";

import { useEffect } from "react";
import { useClerk } from "@clerk/nextjs";

export const UnauthenticatedView = () => {
  const { redirectToSignIn } = useClerk();

  useEffect(() => {
    redirectToSignIn();
  }, [redirectToSignIn]);

  return null;
};
