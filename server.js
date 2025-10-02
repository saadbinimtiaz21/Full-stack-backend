// backend/server.js with basics only no database connection


// import express from 'express';
// const app=express();

// // app.get('/',(req,res)=>{
// //     res.send("server is ready");
// // });
//  // get a list of jokes
// app.get('/api/jokes',(req,res)=>{
//     const jokes = [
//         {
//             id: 1,
//             title: 'A joke is ready',
//             content: 'this  is a joke'
//         },
//         {
//             id: 2,
//             title: 'A joke another is ready',
//             content: 'dabbe'
//         },
//         {
//             id: 3,
//             title: 'A joke is ready',
//             content: 'this  port is jokingly surprise a joke'
//         },
//         {
//             id: 4,
//             title: 'A joke is ready',
//             content: 'this  is a joke'
//         },
//         {
//             id: 5,
//             title: 'A joke is ready',
//             content: 'this  is a joke'
//         }


//     ];
//     res.send(jokes); // its basically api calling and to read we can get into json formatter there we can see the data in json format
// });

// // process.env is used to access environment variables when we are in production environment
// const port = process.env.PORT || 3003;

// app.listen(port, () => {
//     console.log(`server is running at http://localhost:${port}`);
// });