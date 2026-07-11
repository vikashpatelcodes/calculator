const http=require("http");
const url = require("url");

const server=http.createServer((req , res) => {
    const parsedurl= url.parse(req.url, true);
    res.setHeader("Access-Control-Allow-Origin", "*");

    
    if(parsedurl.pathname==="/add"){
        let a=Number(parsedurl.query.num1);
        let b=Number(parsedurl.query.num2);
        let result=a+b;
        res.end(String(result));
    }
    if(parsedurl.pathname==="/sub"){
        let a=Number(parsedurl.query.num1);
        let b=Number(parsedurl.query.num2);
        let result=a-b;
        res.end(String(result));
        
    }
    if(parsedurl.pathname==="/mul"){
        let a=Number(parsedurl.query.num1);
        let b=Number(parsedurl.query.num2);
        let result=a*b;
        res.end(String(result));
    }
    if(parsedurl.pathname==="/div"){
        let a=Number(parsedurl.query.num1);
        let b=Number(parsedurl.query.num2);
        let result=a/b;
        res.end(String(result));
    }

    
})
server.listen(3001, () => {
    console.log("running");
})