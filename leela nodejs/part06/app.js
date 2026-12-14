// // const fs = require('node:fs/promises');

// // (async () => {

// //     const CREATE_A_FILE = 'create a file'
    
// //     const commandFileHandler = await fs.open('./command.txt','r'); // open
// //     commandFileHandler.on('change', async ()=>{
// //         const fileState = await commandFileHandler.stat(); // metadata
// //         const size = fileState.size;
// //         const buff = Buffer.alloc(size); // buffer size
// //         const content = await commandFileHandler.read(buff, 0, size, 0);// (buff, 0, size, 0) (buff, offset, size, position<- start point)
// //         // console.log(content);
// //         const command = buff.toString('utf-8');
// //         console.log(command)

// //         if(command.includes(CREATE_A_FILE)){
// //             // const filePath = command.substring(command.length + 1)
// //             const filePath = command.substring(CREATE_A_FILE.length+1)
// //             console.log(filePath)
// //         }
// //     })



// //     const watcher = fs.watch('./command.txt');
// //     for await (const event of watcher) {
// //         if (event.eventType === 'change') {
// //         await commandFileHandler.emit('change', event);
// //         }
// //     }
// // })();









// const fs = require('node:fs/promises');

// (async () => {

//     const CREATE_A_FILE = 'create a file';

//     const createFile = async (filePath)=>{
//         try{
//             const existingFileHandle = await fs.open(filePath, 'r');
//             console.log(`this is file with path ${filePath} already exists`)
//             await existingFileHandle.close();
//         }catch(e){
//             const newFileHandle = await fs.open(filePath, 'w');
//             console.log('a new file is successfully created');
//             await newFileHandle.close();
//         }
//     }
    
//     const commandFileHandler = await fs.open('./command.txt','r'); // open
//     commandFileHandler.on('change', async ()=>{
//         const fileState = await commandFileHandler.stat(); // metadata
//         const size = fileState.size;
//         const buff = Buffer.alloc(size); // buffer size
//         const content = await commandFileHandler.read(buff, 0, size, 0);// (buff, 0, size, 0) (buff, offset, size, position<- start point)
//         // console.log(content);
//         const command = buff.toString('utf-8');
//         console.log(command)

//         if(command.includes(CREATE_A_FILE)){
//             // const filePath = command.substring(command.length + 1)
//             const filePath = command.substring(CREATE_A_FILE.length+1)
//             await createFile(filePath)
//         }
//     })



//     const watcher = fs.watch('./command.txt');
//     for await (const event of watcher) {
//         if (event.eventType === 'change') {
//         await commandFileHandler.emit('change', event);
//         }
//     }
// })();