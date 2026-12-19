# Minik Harfler

4-5 yaş çocuklar için resimli ve sesli bir İngilizce–Türkçe harf ve kelime oyunu. 150 temel kelime içerir.

## Hızlı deneme

1. Zip'i açın.
2. `index.html` dosyasına çift tıklayın. Oyun tarayıcıda açılır.

İnternet gerekmez; resimler ve sesler `img/` ve `audio/` klasörlerindedir. Ses için ekrana bir kez dokunmanız ya da tıklamanız gerekir; tarayıcılar ilk dokunuştan önce ses çalmaz.

Çift tıklayarak açınca (file://) ana ekrana ekleme çalışmaz. Chrome ayrıca yazı tiplerini yüklemeyebilir ve sistem yazı tipini kullanabilir. Tam deneme için uygulamayı bir sunucudan açın:

```
cd minik-harfler
python3 -m http.server 8000
```

Sonra tarayıcıda http://localhost:8000 adresini açın. Telefonda denemek için bilgisayarla aynı Wi-Fi ağındayken http://<bilgisayarın-IP-adresi>:8000 adresini açın.

## Yayınlama

Bu bir statik web uygulamasıdır; derleme adımı yoktur. Klasörü herhangi bir statik barındırmaya olduğu gibi yükleyin: Netlify, Vercel, GitHub Pages, Cloudflare Pages ya da kendi sunucunuz. En kolayı Netlify Drop'tur: app.netlify.com/drop sayfasına klasörü sürükleyip bırakmanız yeterli. Ana ekrana ekleme ve internetsiz çalışma için adres https olmalıdır; bu servislerin hepsi https verir.

## Özellikler

- **Dil:** İngilizce ya da Türkçe. Seçim cihazda saklanır. Türkçe alfabede ç, ğ, ı, ö, ş, ü harfleri de vardır.
- **Harf rafı:** Renkli harf blokları. Tablette ekranı dolduracak kadar büyürler.
- **Harf sayfası:** Büyük harfe dokununca harfin adı söylenir. İngilizcede ilk girişte "B is for ball!" gibi bir tanıtım da okunur. Sayfada şu bölümler var:
  - O harfle başlayan kelimeler. Harf kırmızıyla işaretlidir.
  - Harfin içinde saklandığı kelimeler.
  - Aile ve arkadaşların adları. Adında o harf geçen kişinin kartı parlar.
  - Her kartta kelimenin diğer dildeki karşılığı da var. Kelimeye dokununca o dilde okunur.
  - Önceki/sonraki harfe ok tuşları, ekrandaki oklar ya da sağa-sola kaydırma ile geçilir.
- **Konular:** Hayvanlar, yiyecekler, taşıtlar gibi 8 kategoriye göre gezinme.
- **Büyütme:** Resme dokununca büyük kart açılır. Kartta kelime, karşılığı, IPA ve Türkçe harflerle okunuş yer alır. Kartlar arasında kaydırarak geçilir, aşağı kaydırınca kapanır.
- **Oyun ("Hangisi?"):** Kelime söylenir, çocuk 3 resimden doğrusunu bulur. Her tur 8 sorudur.
  - Doğru cevapta yıldız, konfeti ve övgü gelir; kelimenin İngilizcesi de okunur.
  - Yanlış cevapta "Bu bir …" denir ve soru tekrarlanır.
  - Oyun ana sayfadan karışık, harf sayfasından o harfle, konu sayfasından o konuyla başlar.
- **Büyükler menüsü:** Sayfanın altındaki dişliye basılı tutunca açılır. Buradan şunlar yapılır:
  - Aile ve arkadaş ekleme: rol, ad, fotoğraf ve isteğe bağlı olarak adın büyüklerin kendi sesiyle kaydı. Kayıtta sessizlik kesilir, ses seviyesi dengelenir.
  - Yıldızları sıfırlama.
  - Ana ekrana ekleme rehberi.
- **Uygulama gibi çalışma (PWA):** Ana ekrana eklenebilir, tam ekran açılır. İlk açılışta bütün dosyalar (yaklaşık 15 MB) saklanır, sonra internetsiz çalışır.
- **Gizlilik:** Aile adları, fotoğraflar, ses kayıtları ve yıldızlar yalnızca cihazdaki localStorage'da tutulur, hiçbir yere gönderilmez.
- **Erişilebilirlik:** Klavye kısayolları (oklar, Esc), görünür odak, hareket azaltma tercihine uyum.

## Sesler

Kelimeler, harfler, oyun cümleleri ve 129 yaygın Türkçe ad için kayıtlı ses dosyaları vardır (`audio/`). Bir ses dosyası yoksa oyun aynı cümleyi cihazın kendi konuşma motoruyla okur. Bu sayede yeni bir kelime eklediğinizde sesi olmasa da oyun çalışır.

Ses dosyaları şu düzendedir:

- `audio/{en,tr}/word/<id>.mp3`: kelime
- `audio/{en,tr}/find/<id>.mp3`: "Find the …!" / "Hangisi …?"
- `audio/{en,tr}/oops/<id>.mp3`: "That's the …" / "Bu …"
- `audio/{en,tr}/letter/<harf>.mp3`: harfin adı (Türkçe özel harfler: ch, gh, ih, oe, sh, ue)
- `audio/en/sound/<harf>.mp3`: harfin sesi
- `audio/en/intro/<harf>.mp3`: "A is for apple!"
- `audio/{en,tr}/praise/0-3.mp3`: övgüler
- `audio/{en,tr}/done/any.mp3`: oyun sonu tebriki
- `audio/tr/name/<ad>.mp3`: kayıtlı adlar

## Dosyalar

| Dosya | İçerik |
|---|---|
| index.html | Ekranlar ve paneller |
| style.css | Görünüm |
| app.js | Oyunun tüm mantığı |
| data.js | 150 kelime (en, tr, kategori, ipa, okunuş) ve kategoriler |
| words.csv | 150 kelimenin listesi (Excel ile açılır) |
| sw.js | İnternetsiz çalışma |
| manifest.webmanifest, icons/ | Ana ekrana ekleme |
| img/ | 150 kelime ve 12 aile rolü için resimler (WebP) |
| audio/ | Ses kayıtları (MP3) |
| fonts/ | Grandstander ve Andika yazı tipleri |

## Yeni kelime eklemek

1. `img/<id>.webp` resmini ekleyin (kare).
2. data.js içindeki `words` listesine bir satır ekleyin: `{"id":"…","en":"…","tr":"…","cat":"animals","ipa":"/…/","say":"…"}`
3. İsterseniz `audio/en/word/<id>.mp3` ve `audio/tr/word/<id>.mp3` dosyalarını ekleyip yollarını data.js'deki `audio` listesine yazın.
4. sw.js içindeki `VERSION` değerini artırın (örneğin `"v3"`). Böylece kullanıcıların cihazındaki eski kopya yenilenir.

## Okunuş notları

- `ipa` alanı İngiliz İngilizcesinin IPA yazımıdır. ˈ işareti vurgulu heceyi gösterir.
- `say` alanı Türkçe harflerle yaklaşık okunuştur.
- Çift ünlüler uzatılarak okunur: "kaar", "trii".
- Türkçede "w" sesi olmadığı için "v" ile yazıldı. Bu ses dudaklar yuvarlak tutularak söylenir.
- "ı" ile yazılan heceler hafif ve vurgusuz okunur.

## Lisanslar

- **Resimler ve sesler:** Titi ABC oyunundan alınmıştır ve onun sahibine aittir. Uygulamayı herkese açık yayınlamadan ya da ticari kullanmadan önce izin alın, ya da bunları kendi dosyalarınızla değiştirin. Dosya adları ve data.js aynı kaldığı sürece kod değişmeden çalışır.
- **Yazı tipleri:** Grandstander ve Andika, SIL Open Font License 1.1. Ayrıntı: fonts/ klasöründeki lisans dosyaları.
- **Kod ve uygulama simgesi:** bu projeye özgüdür.
