"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import * as React from "react";

export function useUrlState() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const get = React.useCallback(
    (key: string) => params.get(key),
    [params]
  );

  const setMany = React.useCallback(
    (entries: Record<string, string | number | undefined | null>, opts?: { replace?: boolean }) => {
      const sp = new URLSearchParams(params.toString());
      Object.entries(entries).forEach(([k, v]) => {
        if (v === undefined || v === null || v === "") sp.delete(k);
        else sp.set(k, String(v));
      });
      const url = `${pathname}?${sp.toString()}`;
      if (opts?.replace) router.replace(url);
      else router.push(url);
    },
    [params, pathname, router]
  );

  return { get, setMany };
}
