# Harem Altın WebSocket Client (Native JS)

Bu proje, Harem Altın'ın yeni WebSocket altyapısını kullanarak anlık döviz ve altın fiyatlarını tarayıcı üzerinden (backend gerektirmeden) almanızı sağlar. Eski "tek JS dosyası" mantığını korur ve GitHub Pages ile %100 uyumludur.

## Özellikler
- **Socket.io Gerektirmez:** Sadece tarayıcının yerleşik `WebSocket` API'sini kullanır.
- **Backend Gerektirmez:** Doğrudan istemci tarafında çalışır.
- **Hafif ve Hızlı:** IIFE yapısı ile global alanı kirletmez, sadece `window.HaremAltin` nesnesini sunar.
- **Otomatik Yeniden Bağlanma:** Bağlantı koptuğunda otomatik olarak tekrar bağlanmaya çalışır.

## Kullanım

Projenize dahil etmek için `haremaltin.js` dosyasını çağırmanız yeterlidir:

```html
<script src="haremaltin.js"></script>
```

### Callback ile Güncellemeleri Yakalama
Veri her güncellendiğinde işlem yapmak için `window.HaremAltinOnUpdate` fonksiyonunu tanımlayabilirsiniz:

```javascript
window.HaremAltinOnUpdate = function(data) {
    console.log("Yeni Fiyatlar:", data);
    // Örn: data.USDTRY.satis
};
```

### Manuel Veri Erişimi
İstediğiniz zaman mevcut en son verilere erişebilirsiniz:

```javascript
const currentPrices = window.HaremAltin.getPrices();
console.log(currentPrices.ALTIN.alis);
```

## GitHub Pages Yayını
1. Bu dosyaları bir GitHub deposuna (repository) yükleyin.
2. Depo ayarlarından (Settings) **Pages** sekmesine gidin.
3. **Branch** olarak `main` (veya `master`) seçin ve kaydedin.
4. Birkaç dakika içinde siteniz `https://kullaniciadi.github.io/depo-adi/` adresinde yayına girecektir.

## Önemli Uyarı
> [!CAUTION]
> Bu proje resmi bir Harem Altın kütüphanesi değildir. WebSocket URL'si ve veri formatı Harem Altın tarafından değiştirilebilir. Ticari kullanımlarda resmi API kanallarını tercih etmeniz önerilir.

## Lisans
MIT
