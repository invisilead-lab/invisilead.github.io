const $=s=>document.querySelector(s), steps=[...document.querySelectorAll('.steps button')], fields=['issue','impact','fix'].map(x=>$('#'+x))
const cases=[fields.map(el=>el.textContent),['Free pickup is hidden until checkout.','A shopper has to enter a full shipping address to discover they can pick up a mug at the studio for free.','Put “Free studio pickup” beside the price. Include the neighbourhood and pickup hours before the shopper adds the mug to their cart.'],['The booking link opens a photo gallery.','A visitor who wants to book a portrait session has to search through captions to find out how to request a date.','Link the profile directly to a booking page. Show session lengths, starting prices and a “Check available dates” button.']]
steps.forEach((b,i)=>b.onclick=()=>{steps.forEach(el=>el.setAttribute('aria-pressed',el===b));fields.forEach((el,j)=>el.textContent=cases[i][j])})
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
