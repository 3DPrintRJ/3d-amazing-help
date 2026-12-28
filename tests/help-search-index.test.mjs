import assert from "node:assert/strict";
import {readFileSync,existsSync,readdirSync} from "node:fs";
import test from "node:test";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
const home=read("index.html");
const cards=[...home.matchAll(/<a class="card(?: [^"]*)?" href="([^"]+)" data-search="([^"]+)">([\s\S]*?)<\/a>/g)]
 .map(([,href,keywords,html])=>({href,search:(keywords+" "+html.replace(/<[^>]+>/g," ")).toLowerCase()}));
const matches=q=>cards.filter(c=>q.toLowerCase().split(/\s+/).every(w=>c.search.includes(w))).map(c=>c.href);
test("Help search keeps current topic aliases and valid links",()=>{
 for(const c of cards) assert.ok(existsSync(new URL("../"+(c.href==="roadmap/"?"roadmap/index.html":c.href),import.meta.url)),c.href);
 for(const [term,page] of [["theme","appearance.html"],["colors","appearance.html"],["buy resell","products.html"],["reset practice","practice-workspace.html"],["sales tax","settings.html"],["starter limits","faq.html"],["maker pro pricing","faq.html"],["settings features","search.html"],["sign in","password-help.html"],["confirmation","password-help.html"],["screenshot","support.html"]])assert.ok(matches(term).includes(page),term);
});
test("Retired testing guide redirects and current customer Help stays available",()=>{
 const guide=read("beta-testing.html");
 assert.ok(guide.includes('noindex,follow')&&guide.includes('url=index.html'));
 for(const page of ["index.html","faq.html","support.html","getting-started.html","dashboard.html","practice-workspace.html","troubleshooting.html","videos.html","whats-new.html","roadmap/index.html"]){
  const html=read(page);
  assert.doesNotMatch(html,/beta-testing\.html|\bBeta Tasks\b|\bbeta testers?\b|\bBeta Testing\b/i,page);
  assert.doesNotMatch(html,/CYBERSALE|Cyber Week|Cyber Sale/i,page);
 }
 const support=read("support.html");
 for(const label of ["Contact Support","security verification","Send to Support","accepted for delivery"])assert.ok(support.includes(label),label);
 assert.ok(read("password-help.html").includes("reopening the original confirmation link"));
});
test("Appearance, Practice, Plan and Search facts remain accurate",()=>{
 const appearance=read("appearance.html"),practice=read("practice-workspace.html"),faq=read("faq.html"),search=read("search.html");
 for(const theme of ["Original Navy &amp; Gold","Midnight &amp; Gold","Teal &amp; Copper","Slate &amp; Evergreen","Indigo &amp; Coral","Ocean &amp; Sand","Plum &amp; Orchid","Graphite &amp; Citrus"])assert.ok(appearance.includes(theme),theme);
 assert.ok(appearance.includes("Current Theme")&&!appearance.includes("<strong>Current Appearance</strong>"),"Active theme label is distinct from original theme name");
 assert.ok(appearance.includes("No theme has been certified"));
 assert.ok(practice.includes("Business Profile &amp; Practice"));
 assert.ok(practice.includes('data-app-target="/settings?section=business&amp;focus=reset-practice"'));
 assert.ok(practice.includes("real Business or Blank Practice"));
 for(const phrase of ["Starter includes 10 Catalog items, 5 saved Customers, 20 completed sales","Maker includes 25 Catalog items, 20 saved Customers, 35 completed sales","1 Event per month","2 Events per month","Pro has no limits","$2.95","$9.95","$99.50","$14.95","$149.50","14-day trial","no automatic charge"])assert.ok(faq.includes(phrase),phrase);
 assert.doesNotMatch(faq,/\bFree plan\b|\bUnrestricted plan\b|10 completed sales total/i);
 assert.ok(faq.includes("Full Restore replaces that Business"));
 assert.ok(search.includes("Settings &amp; features")&&search.includes("Reset Sample Practice"));
});
test("What's New starts at public launch on December 3, 2026",()=>{
 const s=read("whats-new.html");
 assert.ok(s.includes('id="latest"'));
 assert.ok(s.includes('id="dec-03-2026-public-launch"'));
 assert.ok(s.includes('id="dec-04-2026-confirmation-link"'));
 assert.doesNotMatch(s,/id="(?:oct|nov)-|\bBeta Testing\b|CYBERSALE|Cyber Sale/i);
 assert.ok(s.includes("iPhone Safari"));
 assert.ok(s.length<10000);
 const dates=[...s.matchAll(/<section class="release-entry[^"]*"[^>]*>\s*<h2>([A-Z][a-z]+ \d{1,2}, \d{4})\s*—/g)].map(m=>Date.parse(m[1]+" UTC"));
 const count=(s.match(/<section class="release-entry/g)||[]).length;
 assert.equal(dates.length,count,"Every published release has an explicit date");
 assert.ok(dates.every((d,i)=>Number.isFinite(d)&&d>=Date.UTC(2026,11,3)&&(!i||d<=dates[i-1])));
});
test("Help Overview starts with task-based choices before the full directory",()=>{
 const i=read("index.html");
 const start=i.indexOf('class="help-featured"');
 const directory=i.indexOf('id="help-cards"');
 assert.ok(start>=0&&directory>start,"Start choices must precede the directory");
 const links=[
  ['href="getting-started.html"','I\'m new here'],
  ['href="practice-workspace.html"','I want to practice'],
  ['href="create-sale.html"','I want to make a sale'],
  ['href="troubleshooting.html"','Something isn\'t working']
 ];
 for(const [target,text] of links)assert.ok(i.slice(start,directory).includes(target)&&i.slice(start,directory).includes(text),text);
 assert.ok(!i.includes('href="beta-testing.html"'),"Retired testing guide must not be linked");
 assert.ok(i.slice(start,directory).includes('href="videos.html"'),"Video alternative remains accessible");
 assert.equal(cards.length,23,"Directory retains every help topic");
 assert.equal(new Set(cards.map(card=>card.href)).size,23,"No guide is duplicated in the directory");
});
test("Overview topic flow follows how a seller uses the app",()=>{
 const i=read("index.html");
 const groups=['id="getting-started"','id="catalog-inventory"','id="sales-payments"','id="manage-business"','id="settings-setup"','id="help-support"'];
 const positions=groups.map(id=>i.indexOf(id));
 assert.ok(positions.every(v=>v>=0)&&positions.every((v,n)=>!n||v>positions[n-1]),"Groups appear in usage order");
 const catalog=i.slice(positions[1],positions[2]);
 assert.ok(catalog.includes('href="customers.html"')&&catalog.includes('href="catalog-add-item.html"'),"Customers and products are together before sales");
 const other=i.slice(positions[3],positions[4]);
 assert.ok(!other.includes('href="customers.html"')&&other.includes('href="events.html"')&&other.includes('href="reports.html"'),"Events and reports do not hide customer setup");
 assert.ok(i.includes('id="no-results"')&&i.includes('<a href="support.html">contact Support</a>'),"Search has a usable recovery path");
 const script=read("script.js");
 assert.ok(script.includes('noResults.hidden = !q || shown !== 0'),"Empty-state guidance appears only without matches");
 const css=read("styles.css");
 assert.ok(css.includes('.help-home .help-topic-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))'),"Desktop layout groups links by task");
 assert.ok(css.includes('@media(max-width:780px)'),"Guide remains readable on a phone");
});


test("December 28 Help links account recovery and current releases",()=>{
 const recovery='href="https://app.3damazing.com/resend-confirmation"';
 for(const p of ["getting-started.html","password-help.html","troubleshooting.html"])assert.ok(read(p).includes(recovery),p);
 assert.ok(matches("resend confirmation").includes("password-help.html"));
 assert.ok(matches("exact match").includes("search.html"));
 const s=read("whats-new.html");
 for(const id of ["dec-28-2026-confirmation-recovery","dec-23-2026-search-matching","dec-23-2026-assembly-pricing","dec-23-2026-current-theme","dec-23-2026-starter-trial"])assert.ok(s.includes('id="'+id+'"'),id);
 assert.equal((s.match(/class="release-entry latest-release"/g)||[]).length,1);
 assert.ok(read("index.html").includes("Choose among seven themes"));
 assert.ok(read("settings.html").includes("plans have seven themes"));
 const roadmap=read("roadmap/index.html");
 for(let i=1;i<=10;i++)assert.equal((roadmap.match(new RegExp('id="milestone-'+i+'"','g'))||[]).length,1,"Keep voting milestone "+i);
 assert.ok(roadmap.includes('id="milestone-csv-import"'));
 assert.match(roadmap,/road-stop--deferred" id="milestone-1"/);
});

test("Schedule C and marketplace CSV ideas match specific milestones before broad ones",()=>{
 const road=read("roadmap/index.html");
 const source=road.match(/const milestones=(\[[\s\S]*?\]);/)[1];
 const milestones=JSON.parse(source);
 const match=title=>milestones.find(([,terms])=>terms.some(term=>title.toLowerCase().includes(term)))?.[0];
 assert.equal(match("Schedule C Tax Prep Packet"),"milestone-4");
 assert.equal(match("Better sales-tax exports"),"milestone-3");
 assert.equal(match("Etsy shop integration"),"milestone-1");
 assert.equal(match("Etsy marketplace CSV imports"),"milestone-csv-import");
});
