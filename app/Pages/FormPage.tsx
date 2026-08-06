'use client'
import React from 'react';
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {CarsFromData, formSchema} from "@/lib/schema";
import {createCar} from "@/app/services/api.service";

const FormPage = () => {
    const {register, handleSubmit, formState:{errors} } = useForm<CarsFromData>({
        resolver:zodResolver(formSchema)
    });

    const onSubmit = async (data: CarsFromData) => {
      try {
            const response = await createCar(data);
            if (response) {
                console.log('Car created successfully', response);
            }
      } catch (error) {
            console.error('Error creating car:', error);
      }
    };
    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <label className={'label-id'}>
                    Id:
                    <input className={'id'} type='number' {...register('id')}/>
                    {errors.id && <p>{errors.id.message}</p>}
                </label>
                <label className={'label-brand'}>
                    Brand:
                    <input className={'brand'} {...register('brand')}/>
                    {errors.brand && <p>{errors.brand.message}</p>}
                </label>

                <br/>

                <label className={'label-price'}>
                    Price:
                <input className={'price'} type='number'  {...register('price')}/>
                {errors.price && <p>{errors.price.message}</p>}
                </label>
                <br/>

                <label className={'label-year'}>
                    Year:
                    <input className={'year'} type='number' {...register('year')}/>
                    {errors.year && <p>{errors.year.message}</p>}
                </label>
                <button className={'submit'} type="submit">Submit</button>
            </form>
        </div>
    );
};

export default FormPage;