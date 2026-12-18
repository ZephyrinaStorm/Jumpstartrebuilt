(() => {
const cards=Array.from(document.querySelectorAll('.archive-game'));
const search=document.getElementById('catalog-search'), category=document.getElementById('catalog-category');
const count=document.getElementById('catalog-count'), pageText=document.getElementById('catalog-page');
const prev=document.getElementById('catalog-prev'),next=document.getElementById('catalog-next');
let page=0; const size=24;
function render(){
 const query=search.value.trim().toLocaleLowerCase();
 const matches=cards.filter(card=>(!category.value||card.dataset.category===category.value)&&card.querySelector('h3').textContent.toLocaleLowerCase().includes(query));
 const pages=Math.max(1,Math.ceil(matches.length/size));page=Math.min(page,pages-1);
 cards.forEach(card=>card.hidden=true);
 matches.slice(page*size,(page+1)*size).forEach(card=>card.hidden=false);
 count.textContent=matches.length?`Showing ${page*size+1}–${Math.min((page+1)*size,matches.length)} of ${matches.length} archive entries`:'0 archive entries';
 document.getElementById('catalog-empty').hidden=matches.length!==0;
 document.getElementById('catalog-pagination').hidden=matches.length<=size;
 pageText.textContent=`Page ${page+1} of ${pages}`;prev.disabled=page===0;next.disabled=page===pages-1;
}
search.addEventListener('input',()=>{page=0;render()});category.addEventListener('change',()=>{page=0;render()});
prev.addEventListener('click',()=>{page--;render();document.getElementById('archive-catalog').scrollIntoView()});
next.addEventListener('click',()=>{page++;render();document.getElementById('archive-catalog').scrollIntoView()});render();
})();