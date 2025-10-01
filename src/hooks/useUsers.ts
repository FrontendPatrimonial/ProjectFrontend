"use client";

import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { api } from "@/lib/api";
import { notify } from "@/lib/notify";
import { parseApiError } from "@/lib/api-error";

export const UserSchema = z.object({
  id: z.string(),
  name: z.string(),
});
export type UserDTO = z.infer<typeof UserSchema>;
const GetUsersResponseSchema = z.array(UserSchema);

export function useUsers() {
  const q = useQuery<UserDTO[], unknown>({
    queryKey: ["users"],
    queryFn: async () => {
      const { data } = await api.get("/users");
      return GetUsersResponseSchema.parse(data);
    },
    staleTime: 60_000,
  });

  useEffect(() => {
    if (q.isError) notify.error(`Falha ao carregar usuários: ${parseApiError(q.error)}`);
  }, [q.isError, q.error]);

  return q;
}
