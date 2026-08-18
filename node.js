// Enkel interaktivitet: specs-modal, gallery lightbox, konfigurator
document.addEventListener('DOMContentLoaded',()=>{
  const modal = document.getElementById('modal');
  const modalContent = document.getElementById('modal-content');
  const modalClose = document.getElementById('modal-close');

  // Visa specs i modal
  document.querySelectorAll('.btn-primary[data-specs]').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      e.preventDefault();
      const specs = JSON.parse(btn.getAttribute('data-specs'));
      modalContent.innerHTML = `<h3>${specs.name}</h3><ul><li>Topphastighet: ${specs.top}</li><li>0-100: ${specs['0-100']}</li><li>Effekt: ${specs.power}</li></ul>`;
      modal.style.display = 'flex';
    })
  })
  modalClose.addEventListener('click',()=>modal.style.display='none');
  modal.addEventListener('click',(e)=>{ if(e.target===modal) modal.style.display='none' });

  // Gallery lightbox
  document.querySelectorAll('.gallery-grid img').forEach(img=>{
    img.addEventListener('click', ()=>{
      const src = img.getAttribute('data-full') || img.src;
      modalContent.innerHTML = `<img src='${src}' alt='' style='width:100%;height:auto;display:block'>`;
      modal.style.display='flex';
    })
  })

  // Configurator preview (enkelt)
  const cfgPreview = document.getElementById('cfg-preview');
  if(cfgPreview){
    cfgPreview.addEventListener('click', ()=>{
      const model = document.getElementById('cfg-model').value;
      const color = document.getElementById('cfg-color').value;
      alert(`Preview: ${model} i färgen ${color} (platshållare)`);
    })
  }
});
