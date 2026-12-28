const $=s=>document.querySelector(s), steps=[...document.querySelectorAll('.steps button')], fields=['issue','impact','fix'].map(x=>$('#'+x))
const cases=[fields.map(el=>el.textContent),['“Can I pick this up today?”','The shop offers free local pickup, but shoppers only see it after entering a delivery address. I’d put the option right beside the price.','“Free pickup in Leslieville. Order before noon to collect your purchase today.”'],['“How do I book a session?”','A photographer’s bio links to a gallery. Visitors have to search through captions to learn how to book. I’d link straight to available dates.','“Toronto family portraits · 45-minute sessions. Choose a date and book below.”']]
steps.forEach((b,i)=>b.onclick=()=>{steps.forEach(el=>el.setAttribute('aria-pressed',el===b));$('.rule').textContent=['A clearer opening','Beside the price','In the profile'][i];fields.forEach((el,j)=>el.textContent=cases[i][j])})
const form=$('form'), f=form.elements, result=$('#result')
document.querySelectorAll('.pick').forEach(a=>a.onclick=()=>{f.kind.value=a.dataset.kind;result.hidden=true})
form.oninput=()=>{result.hidden=true;f.message.setCustomValidity('')}
form.onsubmit=e=>{
 e.preventDefault()
 if(!f.message.value.trim()){f.message.setCustomValidity('Add a little about your business.');form.reportValidity();return}
 const topic=f.kind.selectedOptions[0].textContent
 const body='Hi Ashley,\n\n'+f.message.value.trim()+(f.shop.value.trim()?'\n\nFind us at '+f.shop.value.trim():'')+'\n\nInterest — '+topic
 $('pre').textContent=body;$('#send').href='mailto:contact@invisilead.ca?subject='+encodeURIComponent('InvisiLead enquiry — '+topic)+'&body='+encodeURIComponent(body)
 result.hidden=false;$('#copy').textContent='Copy message';result.scrollIntoView({block:'nearest'})
 $('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(body);$('#copy').textContent='Copied'}catch{window.getSelection().selectAllChildren($('pre'));$('#copy').textContent='Selected for copying'}}
}
