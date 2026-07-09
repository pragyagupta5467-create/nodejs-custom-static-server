// http -> Used to create an HTTP server.
// fs -> Used to handle file system operations such as reading, writing, creating, and deleting files.
// path -> Used to handle and work with file and directory paths.

const http = require('http');
const fs = require('fs');
const path = require('path');

const port = 3001;

// http module helps to listening some of imcoming msg,outgoing server response;
const server = http.createServer((req, res) => {
const filePath = path.join(__dirname, req.url === '/' ? "index.html" : req.url);
console.log(filePath);

const extName=  String(path.extname(filePath)).toLowerCase()
    
const mimeTypes = {
    '.html' : 'text/html',
    '.css' : 'text/css',
    '.js' : 'text/javascript',
    '.png' : 'image/png',
}

 const contentType = mimeTypes[extName] || 'application/octet-stream'
    
  fs.readFile(filePath , (err, content) => {
     if(err){
        if(err.code === "ENOENT"){
            res.writeHead(404, { "Content-Type": "text/html"} );
            res.end("404: File Not Found BRooooo");
        }
     }else{
        res.writeHead(200, {'Content-Type' : contentType});
        res.end(content, "utf-8");

     }
  });  
}); 



server.listen(port, () => {
    console.log(`server is listening on port ${port}`);
});


