import { toast } from "@/components/Toaster";

export const notify = {
  success(message: string) {
    toast({ type: "success", message });
  },
  error(message: string) {
    toast({ type: "error", message });
  },
  
};
