import type { Metadata } from 'next';
import PostPage from "@/app/pages/PostPage";

type Props = {
    params: {id: string}
}

export const generateMetadata = async ({params}:Props):Promise<Metadata> => {
    const id =  await params.id;
    return {
        title: `Post page title ${id}`,
    };
}

const Page = async ({params}:Props) => {
    const { id } = await params
    return (
        <div>
            <PostPage/>
        </div>
    )
};
export default Page;