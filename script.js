const temaButonu = document.getElementById("tema-butonu");
const iletisimFormu = document.querySelector(".contact-form");
const filtreButonlari = document.querySelectorAll("#filtre-alani button");
const kategoriBloklari = document.querySelectorAll(".category-block");

// Bu fonksiyon, sayfadaki aydınlık ve karanlık tema sınıfını açıp kapatarak düğme metnini günceller.
function temaDegistir() {
    document.body.classList.toggle("light-mode");

    if (temaButonu) {
        if (document.body.classList.contains("light-mode")) {
            temaButonu.textContent = "Karanlık Mod";
        } else {
            temaButonu.textContent = "Aydınlık Mod";
        }
    }
}

// Bu fonksiyon, form gönderilmeden önce ad, e-posta, mesaj ve KVKK onay alanlarını kontrol edip kullanıcıyı bilgilendirir.
function formuDogrula(olay) {
    olay.preventDefault();

    const adDegeri = document.getElementById("ad").value.trim();
    const epostaDegeri = document.getElementById("eposta").value.trim();
    const mesajDegeri = document.getElementById("mesaj").value.trim();
    const kvkkKutusu = document.getElementById("kvkk-onay");
    const durumMesaji = document.getElementById("form-durum");

    const epostaGecerliMi = epostaDegeri.includes("@") && epostaDegeri.includes(".");

    if (adDegeri === "") {
        durumMesaji.textContent = "Ad alanı boş bırakılamaz; lütfen adınızı ve soyadınızı yazın.";
        durumMesaji.style.color = "#f87171";
    } else if (!epostaGecerliMi) {
        durumMesaji.textContent = "Geçerli bir e-posta adresi girin (örneğin ad.soyad@bau.edu.tr).";
        durumMesaji.style.color = "#f87171";
    } else if (mesajDegeri.length < 5) {
        durumMesaji.textContent = "Mesaj alanı çok kısa; lütfen en az 5 karakterlik bir mesaj yazın.";
        durumMesaji.style.color = "#f87171";
    } else if (kvkkKutusu && !kvkkKutusu.checked) {
        durumMesaji.textContent = "Devam etmek için bilgilendirme onay kutusunu işaretleyin.";
        durumMesaji.style.color = "#f87171";
    } else {
        durumMesaji.textContent = "Mesajınız doğrulandı ve başarıyla gönderildi.";
        durumMesaji.style.color = "#4ade80";
        iletisimFormu.reset();
    }
}

// Bu fonksiyon, seçilen kategoriye göre ilgili proje bloklarını gösterir ve diğerlerini gizler.
function kategorileriFiltrele(secilenKategori) {
    for (let i = 0; i < kategoriBloklari.length; i++) {
        const blok = kategoriBloklari[i];
        const blokKategorisi = blok.getAttribute("data-kategori");

        if (secilenKategori === "tumu" || blokKategorisi === secilenKategori) {
            blok.style.display = "block";
        } else {
            blok.style.display = "none";
        }
    }
}

if (temaButonu) {
    temaButonu.addEventListener("click", temaDegistir);
}

if (iletisimFormu) {
    iletisimFormu.addEventListener("submit", formuDogrula);
}

filtreButonlari.forEach(function (buton) {
    buton.addEventListener("click", function () {
        filtreButonlari.forEach(function (b) {
            b.classList.remove("active");
        });
        buton.classList.add("active");

        const secili = buton.getAttribute("data-filtre");
        kategorileriFiltrele(secili);
    });
});