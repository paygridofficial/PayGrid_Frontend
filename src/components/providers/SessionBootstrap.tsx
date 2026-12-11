"use client";

import { useEffect } from "react";
import { refreshSession } from "@/store/api/refreshSession";
import {
  clearSession,
  setCredientials,
  setUser,
  setWallet,
} from "@/store/slices/sessionSlice";
import { useAppDispatch } from "@/store/hooks/useDispatch";
import { useAppSelector } from "@/store/hooks/useSelector";
import { readCachedSession, writeCachedSession } from "@/lib/userCache";

export default function SessionBootstrap({
  children,
}: {
  children: React.ReactNode;
}) {
  const dispatch = useAppDispatch();

  const user = useAppSelector((state) => state.session.user);
  const wallet = useAppSelector((state) => state.session.wallet);
  const status = useAppSelector((state) => state.session.status);

  useEffect(() => {
    const cached = readCachedSession();

    if (cached) {
      dispatch(setUser(cached.user));
      dispatch(setWallet(cached.wallet));
    }

    refreshSession().then((data) => {
      dispatch(data ? setCredientials(data) : clearSession());
    });
  }, [dispatch]);

  useEffect(() => {
    if (status !== "unknown") {
      writeCachedSession(user ? { user, wallet } : null);
    }
  }, [user, wallet, status]);

  return children;
}
