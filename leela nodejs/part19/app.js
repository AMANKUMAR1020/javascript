const fs = require('node:fs/promises');

(async()=>{
    console.time("writeMore");
    const fileHandle = await fs.open("test.txt", "w");
    const stream = fileHandle.createWriteStream();
    let i = 0;
    const writeMany = ()=>{
        while(i < 500000){
            const buff = Buffer.from(` ${i} `);
            if(i === 500000 - 1){
                return stream.end(buff);
                // return , always keeps return 
            }
            i++;
            if(!stream.write(buff)){
                break;
            }
        }
    }
    writeMany();
    
    stream.on('drain', ()=>{
        writeMany();        
    })
    stream.on('finish', ()=>{
        console.timeEnd("writeMore");
        fileHandle.close();
    })
})()