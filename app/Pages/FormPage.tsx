'use client'
import React from 'react';
import {useForm} from "react-hook-form";
import FormValidator from "@/app/Validators/FormValidators";
import {joiResolver} from "@hookform/resolvers/joi";
import {CreateCar} from "@/app/services/api.service";

interface Props {
    brand: string;
    price: number;
    year: number;
}

const FormPage = () => {
    const { register, handleSubmit, formState: { errors }} = useForm<Props>({
        resolver: joiResolver(FormValidator),
    });
    const onSubmit =  async (data:Props) => {
        console.log(data);
        try {
            const response = await  CreateCar(data)
                if(response){
                    console.log('Car Created successfuly',response);
                }
                }catch(errors) {
                    console.log('Errors creating car',errors);
        }
    }

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <label>
                    Brand:
                <input {...register("brand")}  />
                    {errors.brand && <p>errors.brand.message</p>}
                </label>
                <label>
                    Price:
                    <input type='number' {...register("price")} />
                    {errors.price && <p>errors.price.message</p>}
                </label>
                <label>
                    Year:
                    <input type='number' {...register("year")} />
                    {errors.year && <p>errors.year.message</p>}
                </label>
                <button type={'submit'}>Submit</button>
            </form>
        </div>
    );
};

export default FormPage;