const http = require('http');
const path = require('path');
const fs = require('fs');

http.createServer((req, res)=>{


    // 1) STATIC FILE HANDLER
    const ext = path.extname(req.url);
    const staticExtensions = ['.css', '.js', '.png', '.jpg', '.jpeg', '.svg', '.ico', '.webp'];

    if (staticExtensions.includes(ext)) {
        const filePath = path.join(__dirname, req.url);
        const contentType = {
            '.css': 'text/css',
            '.js': 'application/javascript',
            '.png': 'image/png',
            '.jpg': 'image/jpeg',
            '.jpeg': 'image/jpeg',
            '.svg': 'image/svg+xml',
            '.ico': 'image/x-icon',
            '.webp': 'image/webp'
        }[ext];

        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.writeHead(404, { "Content-Type": "text/plain" });
                return res.end("File not found");
            }
            res.writeHead(200, { "Content-Type": contentType });
            res.end(data);
        });

        return; // IMPORTANT: Do not continue to route switch
    }

    switch(req.url){
        case '/':
            const homePath = path.join(__dirname, 'index.html');
            fs.readFile(homePath, (err, data) => {
                if(err){
                    res.statusCode = 500;
                    res.setHeader('Content-Type', 'text/plain');
                    res.end('Internal Server Error');
                }
                else{
                    res.statusCode = 200;
                    res.setHeader('Content-Type', 'text/html');
                    res.end(data);
                }
            })
            break;
        case '/about':
            const aboutPath = path.join(__dirname, 'about.html');
            fs.readFile(aboutPath, (err, data) => {
                if(err){
                    res.statusCode = 500;
                    res.setHeader('Content-Type', 'text/plain');
                    res.end('Internal Server Error');
                }
                else{
                    const about = path.join(__dirname, 'about.html');
                    res.statusCode = 200;
                    res.setHeader('Content-Type', 'text/html');
                    res.end(data);
                }
            })
            break;
        case '/contact':
            const contactPath = path.join(__dirname, 'contact.html');
            fs.readFile(contactPath, (err, data) => {
                if(err){
                    res.statusCode = 500;
                    res.setHeader('Content-Type', 'text/plain');
                    res.end('Internal Server Error');
                }
                else{
                    res.statusCode = 200;
                    res.setHeader('Content-Type', 'text/html');
                    res.end(data);
                }
            })
            break;
        default:
            res.statusCode = 404;
            res.setHeader('Content-Type', 'text/html');
            const notFoundPath = path.join(__dirname, '404.html');
            fs.readFile(notFoundPath, (err, data) => {
                if(err){
                    res.statusCode = 500;
                    res.setHeader('Content-Type', 'text/plain');
                    res.end('Internal Server Error');
                }
                else{
                    res.end(data);
                }
            })
    };
}).listen(8080, ()=>{
  console.log('Server running at http://localhost:8080/');  
});