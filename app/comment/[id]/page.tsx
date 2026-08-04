import type { Metadata } from 'next';
import CommentPage from "@/app/pages/CommentPage";

type Props = {
    params: {id: string}
}

export const generateMetadata = async ({params}:Props): Promise<Metadata> => {
    const id = await params.id;
    return {
        title: `Comment page title ${id}`,
    };
}

const Page = async ({params}:Props) => {
    const {id} = await params;
    return (
        <div>
            <CommentPage/>
        </div>
    )
}
export default Page;