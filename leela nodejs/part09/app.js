const fs = require('node:fs/promises');

(async () => {

    const CREATE_A_FILE = 'create a file';
    const DELETE_A_FILE = 'delete a file';
    const RENAME_A_FILE = 'rename a file';
    const ADD_IN_FILE = 'add a file';

    const createFile = async (filePath)=>{
        try{
            const existingFileHandle = await fs.open(filePath, 'r');
            console.log(`this is file with path ${filePath} already exists`)
            await existingFileHandle.close();
        }catch(e){
            const newFileHandle = await fs.open(filePath, 'w');
            console.log('a new file is successfully created');
            await newFileHandle.close();
        }
    }

    const deleteFile = async(filePath)=>{
        try{
            await fs.unlink(filePath);
            console.log("file deleted successfully");
        }catch(e){
            if(e.code === 'ENOENT'){
                console.log("no file to remove in this path");
            }else{
                console.log("an error occured while removing the file "+ e);
            }
        }
    }

    const renameFile = async (oldFilePath, newFilePath)=>{
        try{
            await fs.rename(oldFilePath, newFilePath);
            console.log("renname file ", oldFilePath, " to ", newFilePath);
        }catch(e){
            if(e.code === 'ENOENT'){
                console.log("no file to remove in this path");
            }else{
                console.log(" An error occured while removing the file");
            }
        }
    }
    const addContent = async (content, filePath)=>{
        try{
            const fileHandle = await fs.open(filePath, 'a');//'w'->override, 'a'->append
            await fileHandle.write(content)
            fileHandle.close()

            //or
            
            // fileHandle.appendFile(filePath, content);

        }catch(e){
            console.log("error in writing the content");
        }
    }
    
    
    const commandFileHandler = await fs.open('./command.txt','r'); // open
    commandFileHandler.on('change', async ()=>{
        const fileState = await commandFileHandler.stat(); // metadata
        const size = fileState.size;
        const buff = Buffer.alloc(size); // buffer size
        const content = await commandFileHandler.read(buff, 0, size, 0);// (buff, 0, size, 0) (buff, offset, size, position<- start point)
        // console.log(content);
        const command = buff.toString('utf-8');
        console.log(command)

        if(command.includes(CREATE_A_FILE)){
            // const filePath = command.substring(command.length + 1)
            const filePath = command.substring(CREATE_A_FILE.length+1)
            await createFile(filePath)
        }

        if(command.includes(DELETE_A_FILE)){
            const filePath = command.substring(DELETE_A_FILE.length+1)
            await deleteFile(filePath);
        }

        if(command.includes(RENAME_A_FILE)){
            const fileIndex = command.indexOf(' to ');
            const oldFilePath = command.substring(RENAME_A_FILE.length + 1, fileIndex);
            const newFilePath = command.substring(fileIndex + 4);
            await renameFile(oldFilePath, newFilePath);
        }

        if(command.includes(ADD_IN_FILE)){
            const fileIndex = command.indexOf(' with content: ');
            const filePath = command.substring(ADD_IN_FILE.length + 1, fileIndex);
            const content = command.substring(fileIndex + 15);
            // console.log(content)
            // console.log(filePath)
            await addContent(content, filePath);
        }
    })



    const watcher = fs.watch('./command.txt');
    for await (const event of watcher) {
        if (event.eventType === 'change') {
        await commandFileHandler.emit('change', event);
        }
    }
})();