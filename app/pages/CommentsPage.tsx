'use client';
import React, {useEffect, useState} from 'react';
import {IComments} from "@/app/components/models/IComments";
import {getComments} from "@/app/components/services/api.service";

const CommentsPage = () => {
    const [comments, setComments] = useState<IComments[]>([]);
    useEffect(() => {
        getComments()
            .then((response) => {
                setComments(response);
            });
    }, []);

    return (
        <div>
            {
                comments.map((comment) => (
                    <div className={'comment'} key={comment.id}>
                        <p>postId:{comment.postId}</p>
                        <p>id:{comment.id}</p>
                        <p>name:{comment.name}</p>
                        <p>email:{comment.email}</p>
                        <p>body:{comment.body}</p>
                    </div>
                ))
            }

        </div>
    );
};

export default CommentsPage;