import React from 'react';
import Link from "next/link";

const Menu = () => {
    const id = 1
    return (
        <ul>
            <li>
                <Link href={'/public'}>Home</Link>
            </li>
            <li>
                <Link href={'/users'}>users</Link>
            </li>
            <li>
                <Link href={'/posts'}>posts</Link>
            </li>
            <li>
                <Link href={'/comments'}>comments </Link>
            </li>
            <li>
                <Link href={`/user/${id}`}>User</Link>
            </li>
            <li>
                <Link href={`/post/${id}`}>Post</Link>
            </li>
            <li>
                <Link href={`/comment/${id}`}>comment</Link>
            </li>
        </ul>
    );
};

export default Menu;