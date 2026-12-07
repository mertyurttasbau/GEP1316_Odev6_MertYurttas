// Değişken tanımlamaları: HTML sayfasındaki ilgili elementleri seçiyoruz.
const temaButonu = document.getElementById("tema-butonu");
const iletisimFormu = document.getElementById("iletisim-formu");
const begeniButonu = document.getElementById("begeni-butonu");
const begeniSayisiAlani = document.getElementById("begeni-sayisi");

let toplamBegeni = 0;

// 1. Etkileşim: Karanlık/Aydınlık Mod Değiştirici
// Bu fonksiyon, sayfanın mevcut temasını kontrol eder ve body etiketine 'dark-mode' sınıfını ekleyip çıkararak görünümü değiştirir.
function temaDegistir() {
    document.body.classList.toggle("dark-mode");
    
    if (document.body.classList.contains("dark-mode")) {
        temaButonu.textContent = "Aydınlık Mod";
    } else {
        temaButonu.textContent = "Karanlık Mod";
    }
}

// 2. Etkileşim: Form Doğrulama (Validation)
// Bu fonksiyon, form gönderilmeden önce ad ve e-posta alanlarının boş olup olmadığını ve e-postanın '@' içerip içermediğini kontrol eder.
function formuDogrula(event) {
    event.preventDefault(); // Sayfanın yenilenmesini ve hatalı verinin gönderilmesini engeller.
    
    const adInput = document.getElementById("ad").value.trim();
    const emailInput = document.getElementById("email").value.trim();
    const mesajAlani = document.getElementById("form-mesaj");

    if (adInput === "") {
        mesajAlani.textContent = "Lütfen adınızı boş bırakmayınız.";
        mesajAlani.style.color = "red";
    } else if (emailInput === "" || !emailInput.includes("@") || !emailInput.includes(".")) {
        mesajAlani.textContent = "Lütfen geçerli bir e-posta adresi giriniz (örnek: isim@alanadi.com).";
        mesajAlani.style.color = "red";
    } else {
        mesajAlani.textContent = "Teşekkürler " + adInput + ", mesajınız başarıyla alındı!";
        mesajAlani.style.color = "green";
        iletisimFormu.reset();
    }
}

// 3. Etkileşim: Beğeni Sayacı (Özel Etkileşim)
// Bu fonksiyon, ziyaretçi butona her tıkladığında beğeni sayacını bir artırır ve güncel sayıyı güvenli şekilde ekrana yazdırır.
function begeniArtir() {
    toplamBegeni += 1;
    if (toplamBegeni >= 10) {
        begeniSayisiAlani.textContent = toplamBegeni + " (Popüler İçerik!)";
    } else {
        begeniSayisiAlani.textContent = toplamBegeni;
    }
}

// Olay Dinleyiciler (Event Listeners): Kullanıcı etkileşimlerini dinler ve ilgili fonksiyonları tetikler.
if (temaButonu) {
    temaButonu.addEventListener("click", temaDegistir);
}

if (iletisimFormu) {
    iletisimFormu.addEventListener("submit", formuDogrula);
}

if (begeniButonu) {
    begeniButonu.addEventListener("click", begeniArtir);
}