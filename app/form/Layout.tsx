import {Metadata} from "next";

export const metadata:Metadata = {
    title:'FormLayout',
}
type Props = {
    children: React.ReactNode;
}
export const FormLayout = ({children}:Props) => {
    return (
        <div>
            {children}
        </div>
    )
}