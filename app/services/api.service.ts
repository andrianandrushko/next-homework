import {ICars} from "@/app/models/ICars";
import axios from "axios";

const baseUrl = 'http://bigbird.space/carsAPI/v1/cars';

export const getCars = async ():Promise<ICars[]> => {
    const cars = await fetch(baseUrl);
    const response = await cars.json();
    return response;
}

export const CreateCar = async (car:ICars):Promise<ICars> => {
    const response = await axios.post(baseUrl, car);
    return response.data;
}