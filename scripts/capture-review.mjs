import {chromium} from 'playwright'
const b=await chromium.launch({channel:'chrome'}),p=await b.newPage()
for(const width of [1440,390]){
await p.setViewportSize({width,height:900})
for(const [n,url] of [['home','/'],['stock','/services?q=stock'],['portal','/client-demo']]){
await p.goto(process.env.TARGET+url);await p.locator('main').waitFor();await p.waitForTimeout(1600)
await p.screenshot({path:'../quality/'+process.env.STAGE+'-'+n+width+'.png'})
}}
await b.close()
