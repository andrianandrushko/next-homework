import {Metadata} from "next";

export const metadata:Metadata = {
    title:'FormLayout',
}
type Props = {
    children: React.ReactNode;
}
const FormLayout = ({children}:Props) => {
    return (
        <div>
            {children}
        </div>
    )
}