// const fs = require('node:fs/promises');

// (async()=>{
//     const watcher = fs.watch('./');

//     for await(const event of watcher){
//         console.log(event)
//     }
// })()

// //rename - when create, delete, add the file
// // change - when make chenges in file





// const fs = require('node:fs/promises');

// (async()=>{
//     const watcher = fs.watch('./');

//     for await(const event of watcher){
//         if(event.eventType === 'change' && event.filename === 'command.txt')
//             console.log(event)
//     }
// })()

// const fs = require('fs/promises');

// (async()=>{
//     const watcher = fs.watch('./command.txt');

//     for await(const event of watcher){
//         if(event.eventType === 'change' && event.filename === 'command.txt')
//             console.log(event)
//     }
// })()

