// const fs = require('fs');

// // const content = fs.readFileSync('./text.txt', 'utf-8');
// const content = fs.readFileSync('./text.txt');// Buffer

// console.log(content)

// promise based
// const fs = require('fs/promises');

// ( async () => {
//     try{
//         const content = await fs.copyFile('./text.txt', 'copy-promise.txt');// ./tex.txt give error
//     }catch(e){
//         console.log(e);
//     }
// })()

// Callback
// const fs = require('fs');

// const content = await fs.copyFile('./text.txt', 'copy-callback.txt', (error)=>{
//     console.log(error);
// });

// // synchronous
// const fs = require('fs');

// const content = fs.copyFileSync('./text.txt', 'copy-synchronous.txt');