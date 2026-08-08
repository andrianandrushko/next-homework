import React from 'react';
import {useForm} from "react-hook-form";
import FormValidator from "@/app/Validators/FormValidators";
import {joiResolver} from "@hookform/resolvers/joi";
import Joi from "joi";
interface Props {
    brand: string;
    price: number;
    year: number;
}

const FormPage = () => {
    const { register, handleSubmit, formState: errors} = useForm({
        resolver: joiResolver(FormValidator),
    });
    const onSubmit =  (data:Props) => {
        console.log(data);
    }

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <label>
                    Brand:
                <input {...register("brand")}  />
                    {errors.brand && errors.brand.message}
                </label>
                <label>
                    Price:
                    <input {...register("price")} />
                    {errors.price && errors.price.message}
                </label>
                <label>
                    Year:
                    <input {...register("year")} />
                    {errors.year && errors.year.message}
                </label>

            </form>
        </div>
    );
};

export default FormPage;