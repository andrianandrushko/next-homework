import {ReactNode} from "react";
import {Metadata} from "next";


export const metadata: Metadata = {
    title: "CarsLayout",
};

type Props = {
    children: ReactNode;
}



export const CarsLayout = ({ children }:Props) => {
    return (
        <div>
            {children}
        </div>
    )
}