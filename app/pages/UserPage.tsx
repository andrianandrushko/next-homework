'use client';
import React, {useEffect, useState} from 'react';
import {IUsers} from "@/app/components/models/IUsers";
import {getUser} from "@/app/components/services/api.service";
import {useParams} from "next/navigation";

const UserPage = () => {
    const {id} = useParams();
    const [user, setUser] = useState<IUsers | null>(null);
    useEffect(() => {
        if (id) {
            getUser(id.toString())
                .then((data) => {
                setUser(data);
            }).catch((error) => {
                console.error('SOMETHING WENT WRONG', error);
            });
        }
    }, [id]);

    return (
        <div>
            {user ? (
                <div className={'user'}>
                    <p>id:{user.id}</p>
                    <h1>name:{user.name}</h1>
                    <p>email:{user.email}</p>
                </div>
            ) : (
                <p>User not found</p>
            )}
        </div>
    );
};

export default UserPage;