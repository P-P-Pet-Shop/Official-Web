import{t as e}from"./orderAlert.X2d0ZF-F.js";import{n as t}from"./cart.Ch1XnBS6.js";import{t as n}from"./api.CeE1PEmJ.js";async function r(){let r=t();if(r.length===0){window.location.href=`/shop`;return}let i=document.getElementById(`checkout-items-list`),a=document.getElementById(`delivery_district`);async function o(){let e=a?.value||`Colombo`,t=(await n(`/cart/validate`,{method:`POST`,body:JSON.stringify({items:r.map(e=>({product_id:e.productId,variant_id:e.variantId,quantity:e.quantity})),district:e})})).data||{},o=t.subtotal??r.reduce((e,t)=>e+t.price*t.quantity,0),s=t.delivery_fee??350,c=t.total??o+s,l=document.getElementById(`co-subtotal`),u=document.getElementById(`co-delivery`),d=document.getElementById(`co-total`);l&&(l.textContent=`Rs. ${o.toLocaleString(`en-US`,{minimumFractionDigits:2})}`),u&&(u.textContent=s===0?`FREE`:`Rs. ${s.toLocaleString(`en-US`,{minimumFractionDigits:2})}`),d&&(d.textContent=`Rs. ${c.toLocaleString(`en-US`,{minimumFractionDigits:2})}`),i&&(i.innerHTML=(t.items||r).map(e=>`
          <div class="flex items-center justify-between text-xs py-1 border-b border-gray-50 last:border-none">
            <div class="flex-1 pr-2">
              <span class="font-bold text-gray-900 block">${e.product_name||e.name}</span>
              ${e.variant_name?`<span class="text-gray-400 block">${e.variant_name}</span>`:``}
              <span class="text-gray-500">Qty: ${e.quantity}</span>
            </div>
            <div class="font-bold text-gray-900">
              Rs. ${(e.subtotal||e.price*e.quantity).toLocaleString(`en-US`,{minimumFractionDigits:2})}
            </div>
          </div>
        `).join(``))}a?.addEventListener(`change`,o),o();let s=document.getElementById(`checkout-form`);document.getElementById(`submit-order-btn`);let c=document.getElementById(`checkout-error`);s?.addEventListener(`submit`,async t=>{t.preventDefault(),c&&c.classList.add(`hidden`),e()})}document.addEventListener(`DOMContentLoaded`,r);