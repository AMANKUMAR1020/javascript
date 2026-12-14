// const fs = require('fs');

// /*
// *  execution : 1.468s
// *  cpu : 27%
// *  memory: 475mb
// */

// (()=>{
//     console.time("writeMore");
//     fs.open('test.txt','w',(err,fd)=>{//fd->file distrutor
//         for(let i = 0; i<500000; i++){
//             fs.write(fd, ` ${i} `, ()=>{});
//         }
//         console.timeEnd("writeMore");
//     })
// })()





// const fs = require('fs');

// /*
// *  execution : 3.237s
// *  cpu : 19%
// *  memory: 27mb
// */


//callback
// (()=>{
//     console.time("writeMore");
//     fs.open('test.txt','w',(err,fd)=>{//fd->file distrutor
//         for(let i = 0; i<500000; i++){
//             fs.writeSync(fd, ` ${i} `);
//         }
//         console.timeEnd("writeMore");
//     })
// })()






const fs = require('fs');

/*
*  execution : 2.478s
*  cpu : 2.5%
*  memory: 25mb
*/

//syncronus
(()=>{
    console.time("writeMore");
    fs.open('test.txt','w',(err,fd)=>{
        for(let i = 0; i<500000; i++){
            const buff = Buffer.from(` ${i} `);
            fs.writeSync(fd, buff);
            //performace decrease when, we change string to buffer
            
        }
        console.timeEnd("writeMore");
    })
})()