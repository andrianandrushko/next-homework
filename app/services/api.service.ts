import {ICars} from "@/app/models/ICars";
import axios from "axios";

const baseCarsUrl = 'http://bigbird.space/carsAPI/v1/cars'


export const getCars = async ():Promise<ICars[]> => {
    const response = await fetch(baseCarsUrl);
    const data = await response.json();
    return data;
}
export const createCar = async (car: ICars):Promise<ICars> => {
    const response = await axios.post<ICars>(baseCarsUrl, car);
    return response.data;
}