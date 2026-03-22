import { z } from "zod"
import { UserType } from "./UserType"


export const LoginSchema =z.object({
    email:z.string().min(1,"Email is required").email("Invalid email address"),
    password:z.string().min(8,"Password must be at least 8 characters"),
    remember:z.boolean().optional()
})

export type LoginType =z.infer<typeof LoginSchema>

export type LoginResponseType = {
    token: string,
    user: UserType
}

export const RegisterSchema =z.object({
    name:z.string().min(2,"Name must be at least 2 characters").max(50,"Name must be less than 50 characters"),
    email:z.string().min(3,"Email is required").email("Invalid email address"),
    password:z.string().min(8,"Password must be at least 8 characters"),
    direct_login:z.boolean().optional(),
    password_confirmation: z
    .string()
    .min(8, "Password confirmation must be at least 8 characters"),
 
}).refine((data) => data.password === data.password_confirmation, {
  message: "Passwords do not match",
  path: ["password_confirmation"], 
    
})

export type RegisterType = z.infer<typeof RegisterSchema>