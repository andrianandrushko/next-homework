'use client'
import React, {useEffect, useState} from 'react';
import {ICars} from "@/app/models/ICars";
import {getCars} from "@/app/services/api.service";

const CarsPage = () => {
const [cars, setCars] = useState<ICars[]>([]);
    useEffect(() => {
        getCars()
            .then((response) => {
                setCars(response);
            });
    }, []);
    return (
        <div>
            {
                cars.map((car) => (
                    <div className={'cars'} key={car.id}>
                        <p>id:{car.id}</p>
                        <p>brand:{car.brand}</p>
                        <p>price:{car.price}</p>
                        <p>year:{car.year}</p>
                    </div>
                ))
            }

        </div>
    );
};

export default CarsPage;