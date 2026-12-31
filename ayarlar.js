window.OYUN_AYARLARI = {
  surum: "1.1", // Konu dosyalarını güncelleyince 2, 3... yap (önbelleği yeniler)
  baslik: "Kim Bilgili Olmak İster?",
  altBaslik: "Sınıf, ders ve konu seçerek yarışmayı başlat",
  varsayilanSure: 30,          // Saniye (0 = süresiz)
  varsayilanTakimSayisi: 2,    // 0 (Takımsız), 2, 3 veya 4
  takimAdlari: ["1. Takım", "2. Takım", "3. Takım", "4. Takım"],
  jokerHakki: 1,               // Takım başına joker hakkı
  yanlistaTekHak: false,       // false: tekrar deneme hakkı verir
  ozelGorselKullan: true,
  ozelSesKullan: true,
  gorseller: {
    kapak: "./assets/images/kapak.png",
    arkaPlan: "./assets/images/arka-plan.png",
    kupa: "./assets/images/kupa.png" // Yoksa otomatik kupa emojisi görünür
  },
  sesler: {
    baslangic: "./assets/audio/baslangic.mp3",
    tiklama: "./assets/audio/tiklama.mp3",
    sure: "./assets/audio/soru-muzigi.mp3",
    dogru: "./assets/audio/dogru.mp3",
    yanlis: "./assets/audio/yanlis.mp3",
    sureBitti: "./assets/audio/sure-bitti.mp3",
    kazanma: "./assets/audio/kazanma.mp3"
  }
};
