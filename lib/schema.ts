    import {z} from "zod";

export const formSchema = z.object({
    id: z.coerce.number().min(1, 'min 1').max(3, 'max 3'),
    brand: z.string().min(3, 'min at least 3 characters').max(10, 'max 10 characters'),
    price: z.coerce.number().min(10000, 'min amount').max(50000, 'max amount'),
    year: z.coerce.number().min(2000, 'min year').max(2024, 'max year')
})

export type CarsFromData = z.infer<typeof formSchema>;