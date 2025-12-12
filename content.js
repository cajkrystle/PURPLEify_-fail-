
function applyTheme(t){
 document.documentElement.removeAttribute('data-purpleify');
 if(t) document.documentElement.setAttribute('data-purpleify',t);
}
chrome.storage.sync.get('theme',r=>applyTheme(r.theme));
chrome.storage.onChanged.addListener(c=>{
 if(c.theme) applyTheme(c.theme.newValue);
});
