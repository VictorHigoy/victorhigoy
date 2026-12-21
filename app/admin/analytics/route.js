import { timingSafeEqual, createHash } from 'node:crypto'
export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

const preferenceScript = `
const toggle = document.getElementById('excludeAnalytics')
const statusText = document.getElementById('preferenceStatus')
function refreshPreference() {
  try {
    toggle.checked = localStorage.getItem('excludeAnalytics') === 'true'
    toggle.disabled = false
    statusText.textContent = 'Applies to this browser on this site.'
  } catch {
    toggle.disabled = true
    statusText.textContent = 'Browser storage is unavailable.'
  }
}
toggle.addEventListener('change', () => {
  try {
    localStorage.setItem('excludeAnalytics', String(toggle.checked))
    refreshPreference()
  } catch {
    refreshPreference()
    statusText.textContent = 'Could not save your preference.'
  }
})
window.addEventListener('storage', refreshPreference)
window.addEventListener('pageshow', refreshPreference)
refreshPreference()
`
const scriptHash = createHash('sha256').update(preferenceScript).digest('base64')

const reply = (body, status = 200, extra = {}) => new Response(body, {status, headers:{
  'Content-Type':'text/html; charset=utf-8','Cache-Control':'private, no-store',
  'X-Robots-Tag':'noindex, nofollow','Referrer-Policy':'no-referrer',
  'Content-Security-Policy':`default-src 'none'; script-src 'sha256-${scriptHash}'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'`,
  ...extra
}})
const hash = text => createHash('sha256').update(text).digest()
const escapeHTML = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const date = d => d.toISOString().slice(0,10)
const number = n => n.toLocaleString('en-US')
const dimensions = {country:'Countries',referrerHostname:'Traffic sources',requestPath:'Pages',deviceType:'Devices',browserName:'Browsers',eventName:'Custom events'}

export async function GET(request){
  const {INSIGHTS_PASSWORD:password, INSIGHTS_TOKEN:token, INSIGHTS_PROJECT_ID:projectId, INSIGHTS_TEAM_ID:teamId}=process.env
  const issues = []
  for (const [name, value] of Object.entries({
    INSIGHTS_PASSWORD: password, INSIGHTS_TOKEN: token,
    INSIGHTS_PROJECT_ID: projectId, INSIGHTS_TEAM_ID: teamId
  })) {
    if (!value?.trim()) issues.push(name + ' is missing or blank')
    else if (value !== value.trim()) issues.push(name + ' has surrounding whitespace')
    else if (name === 'INSIGHTS_PASSWORD' && value.length < 20)
      issues.push(name + ' must contain at least 20 characters')
  }
  if (issues.length) {
    if (process.env.NODE_ENV === 'development')
      console.warn('[Portfolio insights]', issues.join(', '))
    return reply('Dashboard configuration incomplete.',503)
  }
  const auth=request.headers.get('authorization')||''
  if(!auth.startsWith('Basic ') || !timingSafeEqual(hash(auth.slice(6)),hash(Buffer.from('victor:'+password).toString('base64'))))
    return reply('Owner access required.',401,{'WWW-Authenticate':'Basic realm="Portfolio insights"'})
  const days=Number(new URL(request.url).searchParams.get('days'))===28?28:7
  const until=new Date()
  const since=new Date(Date.UTC(until.getUTCFullYear(),until.getUTCMonth(),until.getUTCDate()-days+1))
  async function query(by){
    const dataset=by==='eventName'?'events':'visits'
    const params=new URLSearchParams({projectId,teamId,by,since:since.toISOString(),until:until.toISOString(),limit:by==='day'?'30':'8'})
    try{
      const res=await fetch('https://api.vercel.com/v1/query/web-analytics/'+dataset+'/aggregate?'+params,{
        headers:{Authorization:'Bearer '+token},cache:'no-store',signal:AbortSignal.timeout(8500)
      })
      if(!res.ok)return null
      const result=await res.json()
      return Array.isArray(result.data)?result.data:null
    }catch{return null}
  }
  const keys=['day',...Object.keys(dimensions)]
  const data=Object.fromEntries(await Promise.all(keys.map(async k=>[k,await query(k)])))
  return reply(render(data,days,since,until,false))
}

function render(data,days,since,until,demo){
  const series=Array.from({length:days},(_,i)=>{
    const key=date(new Date(+since+i*86400000))
    const row=data.day?.find(r=>r.timestamp?.slice(0,10)===key)
    return {key,views:Number(row?.pageviews||0),people:Number(row?.visitors||0)}
  })
  const total=series.reduce((sum,d)=>sum+d.views,0)
  const peak=Math.max(1,...series.map(d=>d.views))
  const chart=series.map(({key,views,people},i)=>{
    const title=key+' · '+views+' views · '+people+' visitors'
    return `<div class="bar" tabindex="0" aria-label="${title}"><span>${title}</span><i style="height:${views/peak*100}%"></i><b style="height:${people/peak*100}%"></b><small>${i%Math.ceil(days/7)===0?key.slice(5):''}</small></div>`
  }).join('')
  function list(k){
    const events=k==='eventName', metric=events?'count':'pageviews'
    const rows=data[k]
    const max=Math.max(1,...(rows||[]).map(r=>Number(r[metric]||0)))
    return `<section><h2>${dimensions[k]} <small>${events?'Events':'Views'}</small></h2>${!rows?'<p>Unavailable. Check API access and plan.</p>':!rows.length?'<p>No data for this period.</p>':rows.map(r=>{
      let label=r[k]||(k==='referrerHostname'?'Direct / unknown':'Unknown')
      if(k==='country'&&/^[A-Z]{2}$/.test(label))label=new Intl.DisplayNames(['en'],{type:'region'}).of(label)
      const count=Number(r[metric]||0)
      return `<div class="row"><i style="width:${count/max*100}%"></i><span>${escapeHTML(label)}</span><strong>${number(count)}</strong></div>`
    }).join('')}</section>`
  }
  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Portfolio insights · victorH.</title>
<style>
*{box-sizing:border-box}body{margin:auto;max-width:1160px;padding:32px 5% 64px;background:#f8f7f4;color:#14151b;font:15px Arial,sans-serif}header,nav,h2,.row,.legend{display:flex;align-items:center;justify-content:space-between;gap:10px}header{border-bottom:1px solid #ccc;padding-bottom:20px}header b{font-size:26px;letter-spacing:-2px}em{font:13px monospace;color:#163abc}h1{font-size:clamp(38px,6vw,76px);font-weight:500;letter-spacing:-.07em;margin:32px 0 16px}nav,.legend{flex-wrap:wrap}nav{margin-bottom:22px}a{color:inherit;padding:9px 13px;text-decoration:none;display:inline-block;border-radius:20px}a[aria-current=true]{background:#14151b;color:white}article,section{background:white;padding:24px;border:1px solid #e7e5de;border-radius:16px}article{background:radial-gradient(ellipse at 95% -20%,#ffceb9,transparent 33%),radial-gradient(ellipse at 70% 0,#dce3ff,transparent 49%),white}h2{font-size:21px;font-weight:500;letter-spacing:-.04em;margin:0 0 18px}small,p{font:13px Arial;color:#555;letter-spacing:0}main{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:16px}.row{isolation:isolate;position:relative;padding:10px;margin:5px 0;overflow-wrap:anywhere}.row i{position:absolute;background:#edf1ff;inset:0;z-index:-1;border-radius:5px}.legend strong{font-size:28px;letter-spacing:-1px}.plot{display:flex;height:174px;margin:40px 0 28px;gap:1%;border-bottom:1px solid #ccc}.bar{position:relative;flex:1}.bar i,.bar b{position:absolute;bottom:0;left:8%;width:84%;background:#b1c2ff;border-radius:4px 4px 0 0}.bar b{background:#1645ed}.bar small{position:absolute;top:106%;white-space:nowrap}.bar span{display:none;position:absolute;background:#111;color:white;top:-32px;left:0;white-space:nowrap;padding:7px;font-size:12px;z-index:2;border-radius:6px}.bar:nth-child(n+5) span{left:auto;right:0}.bar:hover span,.bar:focus span{display:block}.legend span{font-size:13px}.legend i{display:inline-block;width:10px;height:10px;background:#b1c2ff;margin:0 5px 0 10px}.legend i:last-child{background:#1645ed}
@media(max-width:680px){main{grid-template-columns:1fr}article,section{padding:16px}.bar small{font-size:10px}.plot{position:relative}.bar:hover span,.bar:focus span{position:fixed;top:8px;left:5%;right:auto}}
</style><header><b>victorH.</b><em>${demo?'DEMO / SAMPLE DATA':'OWNER / PRIVATE'}</em></header><h1>Portfolio insights</h1>
<nav><div>${date(since)} — ${date(until)} · UTC</div><div>${demo?'7-day example':[7,28].map(n=>'<a aria-current="'+(days===n)+'" href="?days='+n+'">'+n+' days</a>').join('')}</div></nav>
${demo?'':`<div style="margin-bottom:22px"><label style="cursor:pointer"><input id="excludeAnalytics" type="checkbox" role="switch" disabled> Exclude my visits from analytics</label>
<small id="preferenceStatus" role="status">Enable JavaScript to change this setting.</small></div>
<script>${preferenceScript}</script>`}
<article>${!data.day?'<p>Traffic unavailable. Check the project, access token and reporting window.</p>':`<div class="legend"><strong>${number(total)} page views</strong><span><i></i>Views<i></i>Daily visitors</span></div><div class="plot">${chart}</div>`}</article>
<main>${Object.keys(dimensions).map(list).join('')}</main><p>${demo?'Illustrative data only. No connection to your portfolio.':'Today is partial. Refresh to update. Each breakdown shows up to eight entries.'}</p></html>`
}
