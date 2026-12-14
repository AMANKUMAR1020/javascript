// const fs = require('node:fs/promises');

// (async()=>{
//     console.time("writeMore");
//     const fileHandle = await fs.open("test.txt", "w");
//     const stream = fileHandle.createWriteStream();
    
//     console.log(stream.writableHighWaterMark);// 16kb;
//     console.log(stream.writableLength);

//     // for(let i = 0; i<500000; i++){
//     //     const buffer = Buffer.from(` ${i} `);
//     //     stream.write(buffer);
//     // }
//     console.timeEnd("writeMore");
// })()









// const fs = require('node:fs/promises');

// (async()=>{
//     console.time("writeMore");
//     const fileHandle = await fs.open("test.txt", "w");
//     const stream = fileHandle.createWriteStream();
    
//     console.log(stream.writableHighWaterMark);// 16kb;
//     const buff = Buffer.from("leela");// "leela change into hexadecimal  value 6c 65 65 6c 61"
//     stream.write(buff);
//     console.log(buff)
//     console.log(stream.writableLength);

//     // for(let i = 0; i<500000; i++){
//     //     const buffer = Buffer.from(` ${i} `);
//     //     stream.write(buffer);
//     // }
//     console.timeEnd("writeMore");
// })()







// const fs = require('node:fs/promises');

// (async()=>{
//     console.time("writeMore");
//     const fileHandle = await fs.open("test.txt", "w");
//     const stream = fileHandle.createWriteStream();
    
//     console.log(stream.writableHighWaterMark);// 16kb;
//     const  buff = Buffer.alloc(10,"9")// 10 bytes of memory and value is 12
//     console.log(buff)
//     console.log(stream.writableLength);

//     console.timeEnd("writeMore");
// })()





const fs = require('node:fs/promises');

(async()=>{
    console.time("writeMore");
    const fileHandle = await fs.open("test.txt", "w");
    const stream = fileHandle.createWriteStream();
    
    console.log(stream.writableHighWaterMark);// 16kb;
    const  buff = Buffer.alloc(10,"9")// 10 bytes of memory and value is 12
    console.log(buff)
    console.log(stream.writableLength);
    setInterval(()=>{},1000)

    console.timeEnd("writeMore");
})()