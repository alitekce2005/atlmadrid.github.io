function gosterModal(oyuncuId) {
    const modal = document.getElementById("oyuncuModal");
    const baslik = document.getElementById("modalBaslik");
    const icerik = document.getElementById("modalIcerik");
  
    const oyuncuBilgi = {
      griezmann: {
        ad: "Antoine Griezmann",
        bilgi: "Fransız milli forvet. Atlético Madrid’in hücum hattında kilit rol oynar. 2014-2019 ve 2021- günümüzde forma giyiyor."
      },
      koke: {
        ad: "Koke",
        bilgi: "Atlético Madrid’in kaptanı. Orta sahada oyunu yönlendiren İspanyol yıldız. Kulüpte altyapıdan yetişti."
      },
      oblak: {
        ad: "Jan Oblak",
        bilgi: "Sloven kaleci. Avrupa'nın en güvenilir kalecilerinden biri olarak kabul edilir."
      }
    };
  
    if (oyuncuBilgi[oyuncuId]) {
      baslik.textContent = oyuncuBilgi[oyuncuId].ad;
      icerik.textContent = oyuncuBilgi[oyuncuId].bilgi;
      modal.style.display = "block";
    }
  }
  
  function kapatModal() {
    document.getElementById("oyuncuModal").style.display = "none";
  }
  
  window.onclick = function(event) {
    const modal = document.getElementById("oyuncuModal");
    if (event.target === modal) {
      modal.style.display = "none";
    }
  };
  document.addEventListener("DOMContentLoaded", function() {
    const modal = document.getElementById("oyuncuModal");
    const span = document.getElementsByClassName("kapat")[0];
  
    span.onclick = function() {
      modal.style.display = "none";
    };
  
    window.onclick = function(event) {
      if (event.target === modal) {
        modal.style.display = "none";
      }
    };
  });