
// ======================================
// NE İZLESEM? - ANA JAVASCRIPT
// ======================================


// FOOTER YILINI OTOMATİK GÜNCELLE
document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});


// SAYFA VE MENÜ ELEMANLARI
const pageLinks = document.querySelectorAll("[data-page]");
const pageSections = document.querySelectorAll(".page-section");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");


// İZİN VERİLEN SAYFALAR
const allowedPages = [
  "home",
  "about",
  "privacy",
  "terms",
  "delete",
  "contact"
];


// MOBİL MENÜYÜ KAPAT
function closeMobileMenu() {
  if (!menuToggle || !navigation) return;

  navigation.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Menüyü aç");
  menuToggle.textContent = "☰";
}


// SAYFA GÖSTER
function showPage(pageName) {

  if (!allowedPages.includes(pageName)) {
    pageName = "home";
  }

  // Bütün sayfaları gizle
  pageSections.forEach((section) => {
    section.classList.remove("active");
  });

  // İstenen sayfayı göster
  const activePage = document.getElementById(`page-${pageName}`);

  if (activePage) {
    activePage.classList.add("active");
  }

  // Menü aktif bağlantısını güncelle
  pageLinks.forEach((link) => {
    link.classList.toggle(
      "active",
      link.dataset.page === pageName
    );
  });

  // Mobil menüyü kapat
  closeMobileMenu();

  // Sayfanın başına dön
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


// MENÜ VE SAYFA LİNKLERİ
pageLinks.forEach((link) => {

  link.addEventListener("click", (event) => {

    event.preventDefault();

    const pageName = link.dataset.page;

    if (!pageName) return;

    const newHash = `#${pageName}`;

    if (window.location.hash !== newHash) {
      history.pushState(
        { page: pageName },
        "",
        newHash
      );
    }

    showPage(pageName);

  });

});


// TARAYICI GERİ / İLERİ TUŞLARI
function readPageFromHash() {

  const pageName =
    window.location.hash.replace("#", "") || "home";

  showPage(pageName);

}

window.addEventListener("popstate", readPageFromHash);


// MOBİL MENÜ AÇMA / KAPATMA
if (menuToggle && navigation) {

  menuToggle.addEventListener("click", () => {

    const isOpen = navigation.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Menüyü kapat" : "Menüyü aç"
    );

    menuToggle.textContent = isOpen ? "×" : "☰";

  });

}


// ESC TUŞUYLA MOBİL MENÜYÜ KAPAT
document.addEventListener("keydown", (event) => {

  if (event.key === "Escape") {
    closeMobileMenu();
  }

});


// EKRAN BOYUTU DEĞİŞİNCE MOBİL MENÜYÜ KAPAT
window.addEventListener("resize", () => {

  if (window.innerWidth > 760) {
    closeMobileMenu();
  }

});


// İLK AÇILIŞTA DOĞRU SAYFAYI GÖSTER
readPageFromHash();


// SAYFA YÜKLENDİ
window.addEventListener("load", () => {

  document.body.classList.add("loaded");

});
