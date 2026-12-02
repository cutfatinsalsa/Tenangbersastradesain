const K='tb_keranjang',rp=n=>'Rp'+n.toLocaleString('id-ID');
const ambil=()=>{try{return JSON.parse(localStorage.getItem(K))||[]}catch(e){return[]}};
const jumlah=()=>ambil().reduce((a,i)=>a+i.qty,0);
function badge(){const s=document.getElementById('jml');if(s)s.textContent=jumlah()}
function simpan(k){try{localStorage.setItem(K,JSON.stringify(k))}catch(e){}badge()}
const nv=document.querySelector('.nav');
if(nv)nv.insertAdjacentHTML('beforeend','<a href="keranjang.html"'+(location.pathname.endsWith('keranjang.html')?' class="ini"':'')+'>Keranjang (<span id="jml">0</span>)</a>');
badge();
document.querySelectorAll('.tambah').forEach(b=>b.onclick=()=>{
  const c=b.closest('.kartu'),k=ambil(),x=k.find(i=>i.id===c.dataset.id);
  x?x.qty++:k.push({id:c.dataset.id,nama:c.dataset.nama,harga:+c.dataset.harga,qty:1});
  simpan(k);b.textContent='Ditambahkan ✓';setTimeout(()=>b.textContent='Tambah ke keranjang',1200)});
const ld=document.getElementById('daftar');
if(ld){
  const $=id=>document.getElementById(id);
  const gambar=()=>{const k=ambil();
    $('kosong').hidden=k.length>0;$('isi').hidden=k.length===0;
    ld.innerHTML=k.map((i,n)=>'<div class="item"><div><h3>'+i.nama+'</h3><span class="ket">'+rp(i.harga)+'</span></div>'
      +'<div class="qty"><button data-a="-" data-n="'+n+'" aria-label="Kurangi">−</button><span>'+i.qty+'</span><button data-a="+" data-n="'+n+'" aria-label="Tambah">+</button></div>'
      +'<b>'+rp(i.harga*i.qty)+'</b><button class="hapus" data-a="x" data-n="'+n+'">Hapus</button></div>').join('');
    $('total').textContent=rp(k.reduce((a,i)=>a+i.harga*i.qty,0))};
  ld.onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=ambil(),i=k[b.dataset.n];
    if(b.dataset.a==='+')i.qty++;if(b.dataset.a==='-')i.qty--;
    if(b.dataset.a==='x'||i.qty<1)k.splice(b.dataset.n,1);simpan(k);gambar()};
  $('form').onsubmit=e=>{e.preventDefault();const f=e.target,k=ambil();if(!k.length)return;
    $('sn').textContent=f.nama.value;$('sk').textContent='TB-'+Date.now().toString().slice(-6);
    $('sm').textContent=f.metode.value;$('st').textContent=rp(k.reduce((a,i)=>a+i.harga*i.qty,0));
    simpan([]);$('isi').hidden=true;$('kosong').hidden=true;$('sukses').hidden=false;scrollTo(0,0)};
  gambar();
}
