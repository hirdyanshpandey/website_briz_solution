import worker from './edge/dist/server/index.js'
import http from 'node:http'
http.createServer(async(q,r)=>{
 const request=new Request('http://localhost:3210'+q.url)
 request.cf={country:q.headers['x-test-region']}
 const response=await worker.fetch(request)
 r.writeHead(response.status,Object.fromEntries(response.headers))
 r.end(Buffer.from(await response.arrayBuffer()))
}).listen(3210,'127.0.0.1')
