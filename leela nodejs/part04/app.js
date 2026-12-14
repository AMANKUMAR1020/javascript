// const fileSystem = require('node:fs/promises');

// (async () => {
//     const watcher = fileSystem.watch('./command.txt');

//     for await (const event of watcher) {
//         const commandFileHandler = await fileSystem.open('./command.txt','r');
//         console.log(commandFileHandler);

//         if (event.eventType === 'change') {
//             console.log(event)
//         }
//     }
// })();




// const fs = require('fs/promises');

// (async () => {
//   const watcher = fs.watch('./');

//   for await (const event of watcher) {
//     const commandFileHandler = await fs.open('./command.txt','r');
//     console.log(commandFileHandler);

//     if (event.filename === 'command.txt' && event.eventType === 'change') {
//       const content = await fs.readFile('./command.txt', 'utf8');
//       console.log(content);
//     }
//   }
// })();




// const fs = require('fs/promises');

// (async () => {
//   const watcher = fs.watch('./');

//   for await (const event of watcher) {
//     const commandFileHandler = await fs.open('./command.txt','r');
    
//     if (event.eventType === 'change') {
//         const fileState = await commandFileHandler.stat();
//         const size = fileState.size;
//         const buff = Buffer.alloc(size);
//         const content = await commandFileHandler.read(buff);
//       console.log(content);
//     }
//   }
// })();




// const fs = require('fs/promises');

// (async () => {
//   const watcher = fs.watch('./');

//   for await (const event of watcher) {
//     const commandFileHandler = await fs.open('./command.txt','r'); // open
    
//     if (event.eventType === 'change') {
//         const fileState = await commandFileHandler.stat(); // metadata
//         const size = fileState.size;
//         const buff = Buffer.alloc(size); // buffer size
//         const content = await commandFileHandler.read(buff, 0, size, 0);// (buff, 0, size, 0) (buff, offset, size, position<- start point)
//       console.log(content);

//       await commandFileHandler.close(); // close
//     }
//   }
// })();