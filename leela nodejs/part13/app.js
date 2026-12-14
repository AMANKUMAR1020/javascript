// const fs = require('node:fs/promises');

// /*
// *  execution : 347.404ms
// *  cpu : 6.7%
// *  memory: 128mb
// */
// (async()=>{
//     console.time("writeMore");
//     const fileHandle = await fs.open("test.txt", "w");
//     const stream = fileHandle.createWriteStream();

//     for(let i = 0; i<500000; i++){
//         const buffer = Buffer.from(` ${i} `);
//         stream.write(buffer);
//     }
//     console.timeEnd("writeMore");
// })()