import type { Metadata } from 'next';
import CommentsPage from "@/app/pages/CommentsPage";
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