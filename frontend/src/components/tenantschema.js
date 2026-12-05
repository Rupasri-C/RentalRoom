import { z } from "zod";

export const tenantSchema = z.object({
    location: z.string().min(1, "Please enter location"),
    stayingDays: z.coerce.number().min(1, "Staying days must be at least 1"),
    totalMembers: z.coerce.number().min(1, "At least one member is required")
});