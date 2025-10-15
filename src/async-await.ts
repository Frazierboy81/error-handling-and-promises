

async function fetchUsers() {
   try 
   { // fetch data from an API
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    // parse the json data
    const users = await response.json();
    // users data
    console.log(users);
    }


catch (e) {
    console.error(e);
} finally {
    console.log('finally');
    }
}

fetchUsers();



async function fetchComments() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/comments");
        const comments = await response.json();
        console.log(comments);
        return comments;
    } catch (error) {
        console.error(error);
    } 
    finally {
        console.log('Data Fetched');
    }
}

try {
    const comments = await fetchComments();
    comments.forEach(comment => console.log(comment.body))
} catch (error){
    console.error(error)
}

fetchComments();