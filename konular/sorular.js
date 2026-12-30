// ════════════════════════════════════════════════════════════════
// OYUN AYARLARI
// ════════════════════════════════════════════════════════════════
window.OYUN_AYARLARI = {
  baslik: "Kim Bilgili Olmak İster?",
  altBaslik: "Konularını seç ve yarışmayı başlat",
  varsayilanSure: 30,          // Saniye (0 yazarsan süresiz çalışır)
  varsayilanTakimSayisi: 2,    // 0 (Takımsız), 2, 3 veya 4
  takimAdlari: ["1. Takım", "2. Takım", "3. Takım", "4. Takım"],
  jokerHakki: 1,               // Takım başına %50 joker hakkı
  yanlistaTekHak: false,       // false: tekrar deneme hakkı verir
  ozelGorselKullan: true,
  ozelSesKullan: true,
  gorseller: {
    kapak: "./assets/images/kapak.png",
    arkaPlan: "./assets/images/arka-plan.png",
    kupa: "./assets/images/kupa.png"
  },
  sesler: {
    baslangic: "./assets/audio/baslangic.mp3",
    tiklama: "./assets/audio/tiklama.mp3",
    sure: "./assets/audio/sure.mp3",
    dogru: "./assets/audio/dogru.mp3",
    yanlis: "./assets/audio/yanlis.mp3",
    sureBitti: "./assets/audio/sure-bitti.mp3",
    kazanma: "./assets/audio/kazanma.mp3"
  }
};

// ════════════════════════════════════════════════════════════════
// ÇOK KONULU SORU HAVUZU
// dogru: 0 = A, 1 = B, 2 = C, 3 = D
// ════════════════════════════════════════════════════════════════
window.OYUN_KONULARI = {
  "es-anlamli-kelimeler": {
    ad: "Eş Anlamlı Kelimeler",
    sorular: [
      {
        puan: 10,
        soru: "“Konuk” kelimesinin eş anlamlısı hangisidir?",
        secenekler: ["Misafir", "Ev sahibi", "Komşu", "Arkadaş"],
        dogru: 0
      },
      {
        puan: 20,
        soru: "“Okul” kelimesinin eş anlamlısı hangisidir?",
        secenekler: ["Sınıf", "Mektep", "Defter", "Kitap"],
        dogru: 1
      },
      {
        puan: 30,
        soru: "“Yaşlı” sözcüğünün eş anlamlısı aşağıdaki cümlelerin hangisinde vardır?",
        secenekler: [
          "Genç çocuk hızlı koştu.",
          "Minik kedi koltukta uyudu.",
          "İhtiyar adam bankta oturdu.",
          "Yeni çanta çok ağırdı."
        ],
        dogru: 2
      },
      {
        puan: 40,
        soru: "“Yanıt” kelimesi yerine aşağıdakilerden hangisi kullanılabilir?",
        secenekler: ["Soru", "Sınav", "Harf", "Cevap"],
        dogru: 3
      },
      {
        puan: 50,
        soru: "“Yıl” ile “……………” sözcükleri eş anlamlıdır.<br>Boşluğa hangisi gelmelidir?",
        secenekler: ["Sene", "Ay", "Hafta", "Mevsim"],
        dogru: 0
      },
      {
        puan: 60,
        soru: "Aşağıdaki kelime çiftlerinden hangisi eş anlamlı <u>değildir</u>?",
        secenekler: [
          "Hekim – Doktor",
          "Siyah – Beyaz",
          "Anı – Hatıra",
          "Vatan – Yurt"
        ],
        dogru: 1
      }
    ]
  },

  "zit-anlamli-kelimeler": {
    ad: "Zıt Anlamlı Kelimeler",
    sorular: [
      {
        puan: 10,
        soru: "“Sıcak” kelimesinin zıt anlamlısı hangisidir?",
        secenekler: ["Ilık", "Güneşli", "Soğuk", "Ateş"],
        dogru: 2
      },
      {
        puan: 20,
        soru: "“Aşağı” kelimesinin zıt anlamlısı hangisidir?",
        secenekler: ["Yukarı", "İleri", "Geri", "Sağ"],
        dogru: 0
      },
      {
        puan: 30,
        soru: "“Taze” kelimesinin zıt anlamlısı aşağıdakilerden hangisidir?",
        secenekler: ["Sert", "Yumuşak", "Sıcak", "Bayat"],
        dogru: 3
      },
      {
        puan: 40,
        soru: "Aşağıdaki cümlelerin hangisinde zıt anlamlı kelimeler birlikte kullanılmıştır?",
        secenekler: [
          "Hava çok soğuk ve rüzgârlı.",
          "Erken kalktı, geç yattı.",
          "Kırmızı kalemimi bulamadım.",
          "Okuldan eve yürüyerek döndü."
        ],
        dogru: 1
      },
      {
        puan: 50,
        soru: "“Gelmek” kelimesinin zıt anlamlısı hangisidir?",
        secenekler: ["Gelmemek", "Bakmak", "Gitmek", "Durmak"],
        dogru: 2
      },
      {
        puan: 60,
        soru: "Aşağıdaki kelime çiftlerinden hangisi zıt anlamlı <u>değildir</u>?",
        secenekler: [
          "Zengin – Fakir",
          "Dar – Geniş",
          "Uzun – Kısa",
          "Yalın – Sade"
        ],
        dogru: 3
      }
    ]
  },

  "noktalama-isaretleri": {
    ad: "Noktalama İşaretleri",
    sorular: [
      {
        puan: 10,
        soru: "Soru anlamı taşıyan cümlelerin sonuna hangi işaret konur?",
        secenekler: [
          "Nokta ( . )",
          "Soru işareti ( ? )",
          "Virgül ( , )",
          "Ünlem ( ! )"
        ],
        dogru: 1
      },
      {
        puan: 20,
        soru: "“Pazardan elma ( ) armut ve muz aldık.”<br>Parantez içine hangi işaret gelmelidir?",
        secenekler: [
          "Nokta ( . )",
          "Ünlem ( ! )",
          "Virgül ( , )",
          "Soru işareti ( ? )"
        ],
        dogru: 2
      },
      {
        puan: 30,
        soru: "“Eyvah ( ) otobüsü kaçırdık ( )”<br>Sırasıyla hangi işaretler gelmelidir?",
        secenekler: [
          "Virgül ve ünlem",
          "Nokta ve virgül",
          "Soru ve nokta",
          "İki nokta ve nokta"
        ],
        dogru: 0
      },
      {
        puan: 40,
        soru: "Özel isimlere gelen ekleri ayırmak için hangi işaret kullanılır?",
        secenekler: [
          "Kısa çizgi ( - )",
          "İki nokta ( : )",
          "Üç nokta ( ... )",
          "Kesme işareti ( ’ )"
        ],
        dogru: 3
      },
      {
        puan: 50,
        soru: "Satır sonuna sığmayan kelimeleri bölerken hangi işaret kullanılır?",
        secenekler: [
          "Uzun çizgi ( — )",
          "Kısa çizgi ( - )",
          "Tırnak işareti ( “ ” )",
          "Virgül ( , )"
        ],
        dogru: 1
      },
      {
        puan: 60,
        soru: "Aşağıdaki cümlelerin hangisinde noktalama işareti <u>yanlış</u> kullanılmıştır?",
        secenekler: [
          "Ankara’dan trenle döndük.",
          "Saat 14.30’da buluşacağız.",
          "Yarın okula gidecek misin.",
          "Yaşasın, sınavı kazandım!"
        ],
        dogru: 2
      }
    ]
  },

  "deyimler-atasozleri": {
    ad: "Deyimler ve Atasözleri",
    sorular: [
      {
        puan: 10,
        soru: "“Burun kıvırmak”<br>Yukarıdaki deyimin anlamı nedir?",
        secenekler: ["Çok sevinmek", "Üzülmek", "Beğenmemek", "Hırs yapmak"],
        dogru: 2
      },
      {
        puan: 20,
        soru: "“Ağzı kulaklarına varmak”<br>Yukarıdaki deyimin anlamı nedir?",
        secenekler: ["Çok sevinmek", "Varlık içinde olmak", "Büyüklenmek", "Beğenmemek"],
        dogru: 0
      },
      {
        puan: 30,
        gorsel: "./assets/images/soru-deyim-30-1.png",
        emoji: "🦶 🦶 👞 ⬇️",
        soru: "Görsellerle ifade edilen deyim hangisidir?",
        secenekler: [
          "Binbir ayak bir ayak üstüne",
          "Ayak üstünde olmak",
          "Ayak basmamak",
          "İki ayağını bir pabuca sokmak"
        ],
        dogru: 3
      },
      {
        puan: 40,
        soru: "Memleketim <u>burnumda tütüyor</u>.<br>Altı çizili deyim ile ne anlatılmak istenmiştir?",
        secenekler: ["Korku", "Özlem", "Kızgınlık", "Dayanışma"],
        dogru: 1
      },
      {
        puan: 50,
        soru: "Aşağıdaki atasözlerinden hangisi iş birliğini öğütler?",
        secenekler: [
          "Gülü seven dikenine katlanır.",
          "İşleyen demir ışıldar.",
          "Kele, köseden yardım gelmez.",
          "El eli yıkar, iki el de yüzü."
        ],
        dogru: 3
      },
      {
        puan: 60,
        soru: "“İşten değil, dişten artar.”<br>Yukarıdaki atasözü hangi konu ile ilgilidir?",
        secenekler: ["Menfaat", "Tasarruf", "Alışkanlık", "Kusursuzluk"],
        dogru: 1
      }
    ]
  },

  "gercek-mecaz-terim": {
    ad: "Gerçek, Mecaz ve Terim Anlam",
    sorular: [
      {
        puan: 10,
        soru: "Aşağıdaki cümlelerin hangisinde “tatlı” kelimesi mecaz anlamda kullanılmıştır?",
        secenekler: [
          "Bebek çok tatlı bakıyordu.",
          "En sevdiğim tatlı kazandibidir.",
          "Çok tatlı yemek zararlıdır.",
          "Şimdi bir tatlı çok iyi giderdi."
        ],
        dogru: 0
      },
      {
        puan: 20,
        soru: "Aşağıdaki cümlelerde altı çizili sözcüklerden hangisi terim anlamlıdır?",
        secenekler: [
          "<u>Sıcak</u> bir çorba ne iyi olurdu!",
          "Son <u>dörtlükte</u> şairin adı geçiyor.",
          "Damla sınıfın <u>gözde</u> öğrencisidir.",
          "<u>Gözlerini</u> elbiseden alamadı."
        ],
        dogru: 1
      },
      {
        puan: 30,
        soru: "Aşağıdaki cümlelerin hangisinde “perde” kelimesi terim anlamda kullanılmıştır?",
        secenekler: [
          "Salonun yeni perdesi çok şık.",
          "Oyunun ikinci perdesi başlıyor.",
          "Rüzgârla beyaz perde havalandı.",
          "Mutfağın perdeleri yıkandı."
        ],
        dogru: 1
      },
      {
        puan: 40,
        soru: "Aşağıdaki cümlelerin hangisinde “açmak” kelimesi mecaz anlamda kullanılmıştır?",
        secenekler: [
          "Gözlerini yavaşça açtı.",
          "Kapıyı sonuna kadar açmış.",
          "Ağaçlar yine çiçek açtı.",
          "En sevdiği arkadaşıyla arasını açtı."
        ],
        dogru: 3
      },
      {
        puan: 50,
        soru: "“Dönmek” sözcüğü aşağıdaki cümlelerin hangisinde mecaz anlamıyla kullanılmıştır?",
        secenekler: [
          "Ablam aniden bana döndü.",
          "Köşedeki marketten sağa döndük.",
          "Bu sınıfta bir şeyler dönüyor.",
          "Yere düşen para hızla dönüyordu."
        ],
        dogru: 2
      },
      {
        puan: 60,
        soru: "Aşağıdaki cümlelerin hangisinde “güneş” sözcüğü terim anlamıyla kullanılmıştır?",
        secenekler: [
          "Güneş gözlüğünü unutmuştu.",
          "Güneş, ısı ve ışık kaynağıdır.",
          "Yağmurdan sonra güneş çıktı.",
          "Güneşin altında bekledi."
        ],
        dogru: 1
      }
    ]
  }
};
