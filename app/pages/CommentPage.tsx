'use client'
import React, {useEffect, useState} from 'react';
import {useParams} from "next/navigation";
import {IComments} from "@/app/components/models/IComments";
import {getComment} from "@/app/components/services/api.service";

const CommentPage = () => {
    const {id} = useParams();
    const [comment, setComment] = useState<IComments | null>(null);
    useEffect(() => {
        if (id) {
            getComment(id.toString())
                .then((data) => {
                    setComment(data);
                }).catch((error) => {
                    console.error('SOMETHING WENT WRONG', error);
                });
        }
    }, [id]);
    return (
        <div>
            {comment ? (
                <div className="comment">
                    <h2>postId:{comment.postId}</h2>
                    <p>id:{comment.id}</p>
                    <p>name:{comment.name}</p>
                    <p>email:{comment.email}</p>
                    <p>body:{comment.body}</p>
                </div>
            ) : (
                <p>Comment not found</p>
            )}
        </div>
    );
};

export default CommentPage;