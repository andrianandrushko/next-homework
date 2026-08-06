import {ICars} from "@/app/models/ICars";

const baseCarsUrl = 'http://bigbird.space/carsAPI/v1/cars'


export const getCars = async ():Promise<ICars[]> => {
    const response = await fetch(baseCarsUrl);
    const data = await response.json();
    return data;
}