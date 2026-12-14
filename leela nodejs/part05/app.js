// const fs = require('fs/promises');


// // decode to readable file
// (async () => {
    
//     const commandFileHandler = await fs.open('./command.txt','r'); // open
//     commandFileHandler.on('change', async ()=>{
//         const fileState = await commandFileHandler.stat(); // metadata
//         const size = fileState.size;
//         const buff = Buffer.alloc(size); // buffer size
//         const content = await commandFileHandler.read(buff, 0, size, 0);// (buff, 0, size, 0) (buff, offset, size, position<- start point)
//         // console.log(content);
//         console.log(buff.toString('utf-8'));    // decode to readable file
//     })

//     const watcher = fs.watch('./command.txt');
//     for await (const event of watcher) {
//         if (event.eventType === 'change') {
//         await commandFileHandler.emit('change', event);
//         }
//     }
// })();