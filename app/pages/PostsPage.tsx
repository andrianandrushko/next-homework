'use client';
import React, {useEffect, useState} from 'react';
import {IPosts} from "@/app/components/models/IPosts";
import {getPosts} from "@/app/components/services/api.service";

const PostsPage = () => {
    const [posts, setPosts] = useState<IPosts[]>([]);
    useEffect(() => {
        getPosts()
            .then((response) => {
                setPosts(response);
            });
    }, []);
    return (
        <div>
            {
                posts.map((post, index) => (
                    <div className={'post'} key={index}>
                        <p>userId:{post.userId}</p>
                        <p>title:{post.title}</p>
                        <p>body:{post.body}</p>
                    </div>
                ))
            }

        </div>
    );
};

export default PostsPage;