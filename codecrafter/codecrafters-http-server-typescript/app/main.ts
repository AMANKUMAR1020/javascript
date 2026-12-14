import * as net from "net";
import { readFile, existsSync, statSync, writeFile } from 'fs';
import * as path from 'path';

console.log("Logs from your program will appear here!");

// Parse the --directory flag
let baseDir = '';
for (let i = 0; i < process.argv.length; i++) {
  if (process.argv[i] === '--directory') {
    baseDir = process.argv[i + 1];
  }
}

const server = net.createServer((socket) => {
  socket.on('data', (dataBuffer) => {
    const data = dataBuffer.toString();

    function respond(res: string | Buffer) {
      if (typeof res === 'string') {
        socket.write(new Uint8Array(Buffer.from(res)));
      } else {
        socket.write(new Uint8Array(res));
      }
      socket.end();
    }

    const headerEndIndex = data.indexOf('\r\n\r\n');
    if (headerEndIndex === -1) {
      respond('HTTP/1.1 400 Bad Request\r\n\r\n');
      return;
    }

    const headerSection = data.substring(0, headerEndIndex);
    const body = dataBuffer.slice(headerEndIndex + 4); // Extract body after headers
    const headers = headerSection.split('\r\n');
    const requestLine = headers[0].split(' ');
    const method = requestLine[0];
    const reqPath = requestLine[1];

    if (reqPath === '/') {
      respond('HTTP/1.1 200 OK\r\n\r\n');
   } else if (reqPath.startsWith('/echo/')) {
      const str = reqPath.substring('/echo/'.length);
      const res =
        'HTTP/1.1 200 OK\r\n' +
        'Content-Type: text/plain\r\n' +
        `Content-Length: ${str.length}\r\n\r\n` +
        str;
      respond(res);

    } else if (reqPath === '/user-agent') {
      const userAgentLine = headers.find(line => line.startsWith('User-Agent:'));
      const userAgent = userAgentLine?.substring('User-Agent: '.length) || '';
      const res =
        'HTTP/1.1 200 OK\r\n' +
        'Content-Type: text/plain\r\n' +
        `Content-Length: ${userAgent.length}\r\n\r\n` +
        userAgent;
      respond(res);

    } else if (method === 'GET' && reqPath.startsWith('/files/')) {
      const filename = reqPath.substring('/files/'.length);
      const filePath = path.join(baseDir,filename);

      // console.log(filePath)

      if (!existsSync(filePath)) {
        respond('HTTP/1.1 404 Not Found\r\n\r\n');
      } else {
        const fileSize = statSync(filePath).size;
        console.log(fileSize)
        readFile(filePath, (err, fileData) => {
          if (err) {
            respond('HTTP/1.1 500 Internal Server Error\r\n\r\n');
          } else {
            const headers =
              'HTTP/1.1 200 OK\r\n' +
              'Content-Type: application/octet-stream\r\n' +
              `Content-Length: ${fileSize}\r\n\r\n`;
            socket.write(new Uint8Array(Buffer.from(headers)));
            socket.write(new Uint8Array(fileData));
            console.log(fileData.toString())
            socket.end();
          }
        });
      }

    } else if (method === 'POST' && reqPath.startsWith('/files/')) {
      const filename = reqPath.substring('/files/'.length);
      const filePath = path.join(baseDir, filename);

      writeFile(filePath, body, (err) => {
        console.log(body.toString())
        if (err) {
          respond('HTTP/1.1 500 Internal Server Error\r\n\r\n');
        } else {
          respond('HTTP/1.1 201 Created\r\n\r\n');
        }
      });

    } else if (reqPath.startsWith('/echo/')) {
      const str = reqPath.substring('/echo/'.length);

      // Parse Accept-Encoding
      const acceptEncodingHeader = data.toString().split('\r\n')[4]//.toLowerCase().indexOf('accept-encoding:')
      console.log(acceptEncodingHeader);
      const acceptsGzip = acceptEncodingHeader.split(": ")[1];
      console.log(acceptsGzip);

      // Build response
      let res = 'HTTP/1.1 200 OK\r\n';
      res += 'Content-Type: text/plain\r\n';
      if (acceptsGzip) {
        res += 'Content-Encoding: gzip\r\n';
      }
      res += `Content-Length: ${acceptsGzip.length}\r\n`
      res += `${acceptsGzip}\r\n`;
      res += str;

      respond(res);
    } else {
      respond('HTTP/1.1 404 Not Found\r\n\r\n');
    }
  });
});

server.listen(4221, "localhost");





















// import * as net from "net";
// import { readFile, existsSync, statSync } from 'fs';
// import * as path from 'path';

// console.log("Logs from your program will appear here!");

// // Parse the --directory flag
// let baseDir = '';
// for (let i = 0; i < process.argv.length; i++) {
//   if (process.argv[i] === '--directory') {
//     baseDir = process.argv[i + 1];
//   }
// }

// const server = net.createServer((socket) => {
//   socket.on('data', (data) => {
//     function respond(res: string | Buffer) {
//       if (typeof res === 'string') {
//         socket.write(new Uint8Array(Buffer.from(res)));
//       } else {
//         socket.write(new Uint8Array(res));
//       }
//       socket.end();
//     }

//     const arr = data.toString().split('\r\n');
//     const requestLine = arr[0].split(' ');
//     const method = requestLine[0];
//     const path = requestLine[1];

//     if (path === '/') {
//       respond('HTTP/1.1 200 OK\r\n\r\n');

//     } else if (path.startsWith('/echo/')) {
//       const str = path.substring('/echo/'.length);
//       const res = 
//         'HTTP/1.1 200 OK\r\n' +
//         'Content-Type: text/plain\r\n' +
//         `Content-Length: ${str.length}\r\n\r\n` +
//         str;
//       respond(res);

//     } else if (path === '/user-agent') {
//       const userAgentLine = arr.find(line => line.startsWith('User-Agent:'));
//       const userAgent = userAgentLine?.substring('User-Agent: '.length) || '';
//       const res = 
//         'HTTP/1.1 200 OK\r\n' +
//         'Content-Type: text/plain\r\n' +
//         `Content-Length: ${userAgent.length}\r\n\r\n` +
//         userAgent;
//       respond(res);

//     } else if (method === 'GET' && path.startsWith('/files/')) {
//       const filename = path.substring(path.indexOf('/files/')+'/files/'.length , path.length);
//       const filePath = `dist/${filename}`;
//       const fileSize = statSync(filePath).size;
//       readFile(filePath, (fileData) => {
//       console.log(filePath)
//       const headers =
//         'HTTP/1.1 200 OK\r\n' +
//         'Content-Type: application/octet-stream\r\n' +
//         `Content-Length: ${fileSize}\r\n\r\n`;
//       socket.write(new Uint8Array(Buffer.from(headers)));
// //      socket.write(new Uint8Array(fileData));
//       socket.end();
//       })


// //       if (!existsSync(filePath)) {
// // //        respond('HTTP/1.1 404 Not Found\r\n\r\n');
// //       } else {
// //         const fileSize = statSync(filePath).size;
// //         readFile(filePath, (err, fileData) => {
// //           if (err) {
// //             respond('HTTP/1.1 500 Internal Server Error\r\n\r\n');
// //           } else {
// //             const headers =
// //               'HTTP/1.1 200 OK\r\n' +
// //               'Content-Type: application/octet-stream\r\n' +
// //               `Content-Length: ${fileSize}\r\n\r\n`;
// //             socket.write(new Uint8Array(Buffer.from(headers)));
// //             socket.write(new Uint8Array(fileData));
// //             socket.end();
// //           }
// //         });
// //       }
//     } else {
//       respond('HTTP/1.1 404 Not Found\r\n\r\n');
//     }
//   });
// });

// server.listen(4221, "localhost");





















// import * as net from "net";

// // You can use print statements as follows for debugging, they'll be visible when running tests.
// console.log("Logs from your program will appear here!");

// const server = net.createServer((socket) => {
//     //socket.write("GET /index.html HTTP/1.1\r\nHost: localhost:4221\r\nUser-Agent: curl/7.64.1\r\nAccept: */*\r\n\r\n");
//     socket.write("HTTP/1.1 200 OK\r\n\r\n");
//     socket.on("data",(data)=>{
//       // console.log(data)

//       // const request = data.toString();
//       // console.log(request)

//       // const request = data.toString().split('\r\n');
//       // console.log(request)

//       // const request = data.toString().split('\r\n');
//       // console.log(request[0])

//       //Extract URL
//       // const request = data.toString().split('\r\n')[0].split(" ");
//       // const [method, path, version] = request;
//       // if(path === '/')
//       //   socket.write("HTTP/1.1 200 OK\r\n\r\n");
//       // else
//       //   socket.write("HTTP/1.1 400 Not Found\r\n\r\n");

//       //Response with body
// //       const request = data.toString().split('\r\n')[0].split(" ");
// //       const [method, path, version] = request;

// //       const echo = '/echo/';
// //       if(path.startsWith(echo)){
// //       const str = path.substring(echo.length, path.length);
// //       console.log(str)
// //       const contentLength = Buffer.byteLength(str);

// //       socket.write(`GET /echo/${str} HTTP/1.1 200 OK\r\n
// // Content-Type: text/plain\r\n
// // content-Length: ${contentLength}\r\n
// // ${str}`);

// //       }else{
// //           const notFoundResponse = 
// //               `HTTP/1.1 404 Not Found\r\n` +
// //               `Content-Length: 0\r\n` +
// //               `\r\n`;

// //           socket.write(notFoundResponse);
// //       }

//   //Read Headers
//   const request = data.toString().split('\r\n')[0].split(" ");
//       const [method, path, version] = request;

//       const Lines = data.toString().split('\r\n');
//       //console.log(Lines);

//       const userAgentLine = Lines.find((line) =>
//         line.toLowerCase().startsWith("user-agent:")
//       );
//       // console.log(userAgentLine?.split(":")[1]);

//       if(userAgentLine){
//       const userAgent = userAgentLine?.split(":")[1]?.trim() || "";
//       const contentLength = Buffer.byteLength(userAgent);

//       const response =
//         `HTTP/1.1 200 OK\r\n` +
//         `Content-Type: text/plain\r\n` +
//         `Content-Length: ${contentLength}\r\n` +
//         `\r\n` +
//         `${userAgent}`;

//       socket.write(response);
//       }  else{
//           const notFoundResponse = 
//               `HTTP/1.1 404 Not Found\r\n` +
//               `Content-Length: 0\r\n` +
//               `\r\n`;

//           socket.write(notFoundResponse);
//       }

// })
//     socket.on("close", () => {
//     socket.end();
//   });
// });

// server.listen(4221, "localhost");

