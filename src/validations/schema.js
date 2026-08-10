import z from 'zod'

export const registerSchema = z.object({
    username: z.string().min(4, "username minimum 4 letters"),
    password: z.string(),
})

export const loginSchema = z.object({
    username: z.string().min("should be email"),
    password: z.string().min(1, 'กรุณากรอก password')
})