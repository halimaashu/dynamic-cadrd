//dummy data


// const post=[
//     {
//         title:"this is title 1",
//         description:"this is description 1"
//     },
//     {
//         title:"this is title 2",
//         description:"this is description 2"
//     },
//     {
//         title:"this is title 3",
//         description:"this is description 3"
//     },
//     {
//         title:"this is title 4",
//         description:"this is description 4"
//     },
//     {
//         title:"this is title 5",
//         description:"this is description 5"
//     },
//     {
//         title:"this is title 6",
//         description:"this is description 6"
//     },
//     {
//         title:"this is title 7",
//         description:"this is description 7"
//     },
//     {
//         title:"this is title 8",
//         description:"this is description 8"
//     },
//     {
//         title:"this is title 9",
//         description:"this is description 9"
//     },
//     {
//         title:"this is title 10",
//         description:"this is description 10"
//     }
// ];

/*data fetch
console

*/
// console.log(axios);
const fetchData=async(config)=>{
    try{
        const res =await axios(config);
    console.log(res.data);
    return res.data;
    }catch(err){
       throw Error("Dat in not found");
    }

};









/*<div class="post">
            <h3 class="post-title">post title</h3>
            <p class="post-description">post description</p>
        </div>*/
//selection all 
const  postsElement= document.querySelector(".posts");


const loadAllData=async()=>{
    const post=await fetchData("https://jsonplaceholder.typicode.com/posts");
    post.map((post)=>{
        // console.log(post)
        const postElement=document.createElement("div");
        postElement.classList.add("post");
        postElement.innerHTML=`
        <p>id:${post.id}</p>

        <h3 class="post-title">${post.title}</h3>
             <p class="post-description">${post.body}</p>`;
            



      postsElement.appendChild(postElement);
            
    });
    
};
loadAllData();




