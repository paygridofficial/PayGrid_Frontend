"use client";

import { useEffect } from "react";
import { refreshSession } from "@/store/api/refreshSession";
import { clearSession, setCredientials } from "@/store/slices/sessionSlice";
import { useAppDispatch } from "@/store/hooks/useDispatch";

export default function SessionBootstrap({
  children,
}: {
  children: React.ReactNode;
}) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    refreshSession().then((data) => {
      dispatch(data ? setCredientials(data) : clearSession());
    });
  }, [dispatch]);

  return children;
}