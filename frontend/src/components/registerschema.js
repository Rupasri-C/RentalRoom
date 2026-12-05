import { z } from "zod";

export const registerschema = z.object({

    name: z.string().min(3, "Name must contain at least 3 letters"),
    email: z.string().email("Enter a valid email"),
    password: z.string().min(8, "Password must contain 8 characters"),
    role: z.string().min(1, "Please select your role")

});