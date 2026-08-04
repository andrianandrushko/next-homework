import {IUsers} from "@/app/components/models/IUsers";
import {IPosts} from "@/app/components/models/IPosts";
import {IComments} from "@/app/components/models/IComments";


const baseUsersUrl = 'https://jsonplaceholder.typicode.com/users'

const basePostsUrl = 'https://jsonplaceholder.typicode.com/posts'

const baseCommentsUrl = 'https://jsonplaceholder.typicode.com/comments'



export const getUsers = async (): Promise<IUsers[]> => {

    const response = await fetch(baseUsersUrl)
    const data = await response.json()

    return data
}

export const getPosts = async (): Promise<IPosts[]> => {
    const response = await fetch(basePostsUrl)
    const data = await response.json()

    return data
}

export const getComments = async (): Promise<IComments[]> => {
    const response = await fetch(baseCommentsUrl)
    const data = await response.json()

    return data
}

export const getUser = async (id: string): Promise<IUsers | null> => {
    const response = await fetch(`${baseUsersUrl}/${id}`);
    const data = await response.json();
    return data;
};

export const getPost = async (id: string): Promise<IPosts | null> => {
    const response = await fetch(`${basePostsUrl}/${id}`);
    const data = await response.json();
    return data;
}

export const getComment = async (id: string): Promise<IComments | null> => {
    const response = await fetch(`${baseCommentsUrl}/${id}`);
    const data = await response.json();
    return data
}