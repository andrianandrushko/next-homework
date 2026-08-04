import type { Metadata } from 'next';
import React from 'react';
import UserPage from "@/app/pages/UserPage";
type Props = {
    params: {id: string}
}

export const generateMetadata = async ({params}:Props): Promise<Metadata> => {
    const id = params.id;
    return {
        title: `User page title ${id}`
    };
}
const Page = async ({ params }: Props) => {
    const { id } = await params;
    return (
        <div>
            <UserPage/>
        </div>
    );
};

export default Page;