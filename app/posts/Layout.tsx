import {Metadata} from "next";




export const metadata:Metadata = {
    title: 'PostsLayout',
}

type Props = {
    children: React.ReactNode;
}


export const PostsLayout = ({children}:Props) => {
    return (
        <div>
            {children}
        </div>
    )
}
export default PostsLayout;