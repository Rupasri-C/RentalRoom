import { z } from "zod";

export const ownerschema = z.object({
    location: z.string().min(1, "Please enter location"),
    rentPerDay: z.coerce.number().min(1, "Rent must be greater than zero"),
    availableSpaces: z.coerce.number().min(1, "At least one space is required")
});