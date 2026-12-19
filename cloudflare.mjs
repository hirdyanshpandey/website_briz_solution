export default {
 async fetch(request,env){
  if(!['GET','HEAD'].includes(request.method))return new Response(null,{status:405})
  const url=new URL(request.url)
  if(!/\.[a-z0-9]+$/i.test(url.pathname))url.pathname=url.pathname.replace(/\/?$/,'/index.html')
  const asset=await env.ASSETS.fetch(new Request(url,request))
  if(!asset.ok||!/(\.html|\.xml|robots\.txt)$/.test(url.pathname))return asset
  const region=request.cf?.country||''
  const body=(await asset.text()).replaceAll('https://briz-solution.hirdyansh-pandey.chatgpt.site',url.origin)
   .replace('<html lang="en">','<html lang="en" data-region="'+(/^[A-Z]{2}$/.test(region)?region:'')+'">')
  return new Response(request.method==='HEAD'?null:body,{headers:{'Content-Type':asset.headers.get('Content-Type'),'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}})
 }
}
