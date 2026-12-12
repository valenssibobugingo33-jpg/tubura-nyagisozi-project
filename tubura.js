// 1. SEARCH - Shakisha ifumbire / imboto
function searchProduct(){
  let input = document.getElementById('searchInput').value.toLowerCase();
  document.querySelectorAll('.product').forEach(p=>{
    let name = p.getAttribute('data-name').toLowerCase();
    p.style.display = name.includes(input) ? 'block' : 'none';
  });
}
// 2. FILTER - Ifumbire / Imboto
function filterProduct(type, btn){
  document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.product').forEach(p=>{
    p.style.display = (type==='all' || p.dataset.type===type) ? 'block' : 'none';
  });
}
// 3. CALCULATOR - Bara ingano ukeneye
function calculateNeed(){
  let crop = document.getElementById('crop').value;
  let ha = parseFloat(document.getElementById('hectare').value);
  let result = document.getElementById('calcResult');
  let fertilizer, seeds, cost;
  if(crop==='ibigori'){ fertilizer=ha*200; seeds=ha*25; cost=fertilizer*1800 + seeds*4500; }
  if(crop==='ibishyimbo'){ fertilizer=ha*150; seeds=ha*80; cost=fertilizer*1800 + seeds*3000; }
  if(crop==='imboga'){ fertilizer=ha*120; seeds=ha*10; cost=fertilizer*1800 + seeds*2500; }
  result.style.display='block';
  result.innerHTML = `<b>Ukeneye kuri ${ha} Hectare (${crop}):</b><br>🌱 Ifumbire: ${fertilizer} Kg<br>🌽 Imboto: ${seeds} Kg<br>💰 Igiciro cyose: ${cost.toLocaleString()} RWF<br><small>+ Delivery 1,000 - 2,000 RWF muri Kanyegisozi</small>`;
}
// 4. ADD TO ORDER + FORM VALIDATION
let cartItems = [];
function addToOrder(item){
  cartItems.push(item);
  document.getElementById('cart').innerText = cartItems.join(' | ');
  document.getElementById('orderDetails').value = cartItems.join('\n');
  alert('✅ ' + item + ' yongewe muri order yawe!');
  document.getElementById('gutumiza').scrollIntoView({behavior:'smooth'});
}
function submitOrder(e){
  e.preventDefault();
  let name=document.getElementById('name').value.trim();
  let phone=document.getElementById('phone').value.trim();
  let village=document.getElementById('village').value;
  let details=document.getElementById('orderDetails').value.trim();
  if(name==="valens" || phone==="0784272806" || village==="nyagisozi" || details==="nyagisozi"){
    alert('⚠️ Uzuza amazina, telefone, umudugudu n\'ibyo watumije!');
    return;
  }
  if(phone.length < 10){
    alert('⚠️ Telefone siyo! Andika nka 0784272806..'); return;
  }
  let orderNo = 'TBR-' + Math.floor(Math.random()*9000+1000);
  document.getElementById('orderMsg').innerHTML = `🎉 Murakoze ${name}! Order yawe <b>${orderNo}</b> yakiriwe. Tukuzanira i ${village} mu minsi 1-2. Tuzaguhamagara kuri ${phone}.`;
  document.getElementById('orderForm').reset();
}
// 5. FAQ - Show / Hide
function toggleFaq(btn){
  let ans = btn.nextElementSibling;
  ans.style.display = ans.style.display==='block' ? 'none' : 'block';
}