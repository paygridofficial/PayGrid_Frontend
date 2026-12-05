"use client";

import { useEffect } from "react";
import { refreshSession } from "@/store/api/refreshSession";
import { clearSession, setCredientials, setUser } from "@/store/slices/sessionSlice";
import { useAppDispatch } from "@/store/hooks/useDispatch";
import { useAppSelector } from "@/store/hooks/useSelector";
import { readCachedUser, writeCachedUser } from "@/lib/userCache";

export default function SessionBootstrap({
  children,
}: {
  children: React.ReactNode;
}) {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.session.user)
  const status = useAppSelector((state) => state.session.status)

  useEffect(() => {
    const cached = readCachedUser()
    if (cached) dispatch(setUser(cached))

    refreshSession().then((data) => {
      dispatch(data ? setCredientials(data) : clearSession());
    });
  }, [dispatch]);

  useEffect(() => {
    if (status !== "unknown") writeCachedUser(user)
  }, [user, status])

  return children;
}