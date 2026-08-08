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
                <label className={'label-brand'}>
                    Brand:
                <input className={'brand'} {...register("brand")}  />
                    {errors.brand && <div>{errors.brand.message}</div>}
                </label>
                <label className={'label-price'}>
                    Price:
                    <input className={'price'} type='number' {...register("price")} />
                    {errors.price && <div>{errors.price.message}</div>}
                </label>
                <label className={'label-year'}>
                    Year:
                    <input className={'year'} type='number' {...register("year")} />
                    {errors.year && <div>{errors.year.message}</div>}
                </label>
                <button className={'submit'} type={'submit'}>Submit</button>
            </form>
        </div>
    );
};

export default FormPage;