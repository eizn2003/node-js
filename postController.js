const posts = [
    {
        id: 1,
        title: "First Post",
    },
    {
        id: 2,
        title: "Second Post",
    }
]

export const getAllPosts = () => {return posts};

function getPostsLength(){
    return posts.length;
}

export default getPostsLength;