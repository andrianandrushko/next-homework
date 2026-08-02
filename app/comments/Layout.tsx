import {Metadata} from "next";



export const metadata:Metadata = {
    title: 'CommentsLayout',
}

type Props = {
    children: React.ReactNode;
}

export const CommentsLayout = ({children}:Props) => {
    return (
        <div>
            {children}
        </div>
    )
}