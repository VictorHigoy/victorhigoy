import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {runInNewContext} from 'node:vm'
const src=readFileSync(new URL('../app/admin/analytics/route.js',import.meta.url),'utf8')
const {GET,render}=await import('data:text/javascript;base64,'+Buffer.from(src+'\nexport {render}').toString('base64'))
const since=new Date('2026-12-15T00:00Z')
const data={day:[32,46,53,45,66,39,57].map((pageviews,i)=>({pageviews,visitors:[21,32,47,28,45,21,34][i],timestamp:new Date(+since+i*86400000).toISOString()}))}
for(const [k,values] of Object.entries({country:{PH:140,US:92,CA:75,GB:31},referrerHostname:{'linkedin.com':119,'Direct / unknown':102,'google.com':87,'github.com':30},requestPath:{'/':270,'/projects':68},deviceType:{Desktop:215,Mobile:112,Tablet:11},browserName:{Chrome:228,Safari:82,Firefox:28},eventName:{'Project opened':75,'Résumé clicked':32,'Ask Victor opened':22,'Contact clicked':12}}))data[k]=Object.entries(values).map(([label,n])=>({[k]:label,pageviews:n,count:n}))
if(process.argv.includes('--preview')) writeFileSync(new URL('Portfolio-Insights.html',import.meta.url),render(data,7,since,new Date('2026-12-21T22:00Z'),true))
Object.assign(process.env,{INSIGHTS_PASSWORD:'sample-only-password-123',INSIGHTS_PROJECT_ID:'demo',INSIGHTS_TEAM_ID:'demo',INSIGHTS_TOKEN:'fake_token'})
const url='https://example.org/admin/analytics'
const password=process.env.INSIGHTS_PASSWORD
process.env.INSIGHTS_PASSWORD=''
assert.equal((await GET(new Request(url))).status,503)
process.env.INSIGHTS_PASSWORD=password
assert.equal((await GET(new Request(url,{headers:{authorization:'Basic invalid'}}))).status,401)
assert.equal((await GET(new Request(url))).status,401)
const req=new Request(url,{headers:{authorization:'Basic '+Buffer.from('victor:'+process.env.INSIGHTS_PASSWORD).toString('base64')}})
data.requestPath.push({requestPath:'<script>',pageviews:5})
globalThis.fetch=async u=>Response.json({data:data[new URL(u).searchParams.get('by')]})
const dashboard=await GET(req)
const html=await dashboard.text()
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1]
const digest=createHash('sha256').update(script).digest('base64')
assert(dashboard.headers.get('content-security-policy').includes("'sha256-"+digest+"'"))
const storage=new Map()
const toggle=new EventTarget()
function openDashboard(){
  runInNewContext(script,{
    window:new EventTarget(),
    document:{getElementById:id=>id==='excludeAnalytics'?toggle:{}},
    localStorage:{getItem:key=>storage.get(key),setItem:(key,value)=>storage.set(key,value)}
  })
}
openDashboard()
assert.equal(toggle.checked,false)
toggle.checked=true
toggle.dispatchEvent(new Event('change'))
assert.equal(storage.get('excludeAnalytics'),'true')
toggle.checked=false
openDashboard()
assert.equal(toggle.checked,true)
toggle.checked=false
toggle.dispatchEvent(new Event('change'))
assert.equal(storage.get('excludeAnalytics'),'false')
const month=await GET(new Request(url+'?days=28',{headers:req.headers}))
assert.equal(month.headers.get('cache-control'),'private, no-store')
assert.equal((await month.text()).match(/class="bar"/g).length,28)
assert(html.includes('&lt;script&gt;')&&!html.includes('fake_token')&&html.includes('Contact clicked'))
globalThis.fetch=async()=>new Response('',{status:403})
assert((await (await GET(req)).text()).includes('Traffic unavailable'))
console.log('Tests passed')
