// const fs = require('node:fs/promises');


// /*
// *  execution : 14.61s
// *  cpu : 25%
// *  memory: 50mb
// */

// (async ()=>{
//     console.time("writeMore");
//     const fileHandle = await fs.open('test.txt','w');
//     for(let i = 0; i<500000; i++){
//         await fileHandle.write(` ${i} `)
//     }
//     console.timeEnd("writeMore");
// })()