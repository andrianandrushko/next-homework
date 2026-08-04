'use client'
import React, {useEffect,  useState} from 'react';
import {useParams} from "next/navigation";

import {getPost} from "@/app/components/services/api.service";
import {IPosts} from "@/app/components/models/IPosts";


const PostPage = () => {
    const {id} = useParams();
    const [post, setPost] = useState<IPosts | null>(null);
    useEffect(() => {
       if (id){
           getPost(id.toString())
               .then((data) => {
                   setPost(data);
               }).catch((error) => {
               console.log('something went wrong:', error);
           })
       }
    }, [id]);

    return (
        <div>
            {post ? (
                <div className={'post'}>
                    <p>userId:{post.userId}</p>
                    <p>title:{post.title}</p>
                    <p>body:{post.body}</p>
                </div>
                )  : (
                <p>Post not found</p>
            )}
        </div>
    );
};

export default PostPage;