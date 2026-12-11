const http=require('http');
const server=http.createServer((req,res)=>{
    res.writeHead(200,{
        'content-type':'text/plain'
    });
    res.end('Hello ! My first Devops CI/CD project i.e, Automate code deployment using CI/CD pipelines(GitHub Actions)')

});
server.listen(3000,()=>{
    console.log('Server running on port 3000');
});