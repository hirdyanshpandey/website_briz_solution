// The edge runtime derives the country from the connection. Do not log or store visitor addresses.
export default {
 async fetch(request) {
  const path=new URL(request.url).pathname
  if(!['GET','HEAD'].includes(request.method))return new Response('Method not allowed',{status:405})
  const key=path.replace(/\/$/,'')||'/'
  const item=Object.hasOwn(files,key)?files[key]:null
  if(!item)return new Response('Page unavailable',{status:404})
  const [mime,content]=item
  const html=mime.startsWith('text/html')
  const headers={'Content-Type':mime,'Cache-Control':html?'private, no-store':'public, max-age=300','X-Content-Type-Options':'nosniff'}
  if(request.method==='HEAD')return new Response(null,{headers})
  let body=content
  if(html){
   const country=request.cf?.country||request.headers.get('CF-IPCountry')||''
   body=body.replace('<html lang="en">','<html lang="en" data-region="'+(/^[A-Z]{2}$/.test(country)?country:'')+'">')
  }else if(/^(image|font)/.test(mime)){
   const data=atob(content)
   body=new Uint8Array(data.length)
   for(let i=0;i<data.length;i++)body[i]=data.charCodeAt(i)
  }
  return new Response(body,{headers})
 }
}
