const http=require('http');
//const requestHandler=require('./index');
const server=http.createServer((req,res)=>{
    console.log(req);
    res.setHeader("Content-Type", "text/html");
       res.write(`<html">
                    <head> 
                          <title>Welcome to calculator</title>
                    </head>
                    <body>
                            <h1>google
                            </h1>
                            
                    </body>
               </html>`);
});
const Port=3000;
server.listen(Port,()=>{
    console.log(`server is running at http://localhost:${Port}`);
});