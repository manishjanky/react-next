"use client";

import { useEffect, useState } from "react";

export function useSession() {
  // Your session logic here
  const [session, setSession] = useState<string | null>(getToken());
  const [isExpired, setIsExpired] = useState<boolean>(isTokenExpired(session));
  // isExpired && setSession(null);

  useEffect(() => {
    const checkIsValid = () => {
      const currentToken = getToken();
      setIsExpired(isTokenExpired(currentToken));
    };
    const interval = setInterval(checkIsValid, 5000);
    return () => clearInterval(interval);
  }, []);

  return {
    session,
    isExpired,
  };
}

function isTokenExpired(token: string | null) {
  if (!token) return true;

  const payload = JSON.parse(atob(token.split(".")[1]));
  return Date.now() > payload.iat;
}

function getToken() {
  return "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0.KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30";
}
