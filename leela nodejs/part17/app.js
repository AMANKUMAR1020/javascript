// const fs = require('node:fs/promises');

// (async()=>{
//     console.time("writeMore");
//     const fileHandle = await fs.open("test.txt", "w");
//     const stream = fileHandle.createWriteStream();
    
//     console.log(stream.writableHighWaterMark);// 16kb;

// //    const  buff = Buffer.alloc(16384,"9")
// //    console.log(stream.write(buff))// false , because it indicate that your buffer is full, it cannot take more data

//     const  buff = Buffer.alloc(16383,"9")

//     console.log(stream.write(buff));// true , because , you can still add data in buffer

//     console.log(buff)

//     console.log(stream.writableLength);

//     fileHandle.close();

//     console.timeEnd("writeMore");
// })()









// const fs = require('node:fs/promises');

// (async()=>{
//     console.time("writeMore");
//     const fileHandle = await fs.open("test.txt", "w");
//     const stream = fileHandle.createWriteStream();
    
//     console.log(stream.writableHighWaterMark);// 16kb;

//     const  buff = Buffer.alloc(16383,"9")

//     console.log(stream.write(buff));
//     console.log(buff)

//     console.log(stream.write(Buffer.alloc(1,'a')));
//     console.log(stream.write(Buffer.alloc(1,'a')));
//     console.log(stream.write(Buffer.alloc(1,'a')));
//     //by adding more and more value buffer memory is decrese, which is very bad
//     console.log(buff)


//     console.log(stream.writableLength);

//     fileHandle.close();

//     console.timeEnd("writeMore");
// })()




/*
Drain Event in Streams
In the context of streams, the 'drain' event is emitted when the stream's internal buffer is emptied and it's safe to write more data.
Think of it like a pipe with water flowing through it. When the pipe is full (buffered), you can't add more water (write more data) without overflowing. But when the water flows out (buffer is drained), the pipe has space for more water again.
In stream terminology:
Buffering: temporarily storing data in memory before processing or writing it.
Drain: when the buffer is emptied, and the stream is ready to accept more data.
When a stream emits a 'drain' event, it signals that the buffer has been emptied, and you can safely write more data without causing backpressure or overflowing the buffer.
*/

// const fs = require('node:fs/promises');

// (async()=>{
//     console.time("writeMore");
//     const fileHandle = await fs.open("test.txt", "w");
//     const stream = fileHandle.createWriteStream();
    
//     console.log(stream.writableHighWaterMark);// 16kb;

//     const  buff = Buffer.alloc(16383,"9")

//     console.log(stream.write(buff));
//     console.log(buff)

//     console.log(stream.write(Buffer.alloc(1,'a')));
//     console.log(stream.write(Buffer.alloc(1,'a')));
//     console.log(stream.write(Buffer.alloc(1,'a')));

//     stream.on('drain', ()=>{// flush the buffer
//         console.log(stream.writableLength);
//         console.log("you are now safe to write more");
//     })
//     console.log(buff)

//     //await fileHandle.close();

//     console.timeEnd("writeMore");
// })()