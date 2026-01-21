/**
 * Harem Altın WebSocket Plugin
 * Native WebSocket kullanarak anlık fiyat verilerini çeker.
 * GitHub Pages ve tek JS dosyası kullanımı ile %100 uyumludur.
 */

(function (window) {
    'use strict';

    // WebSocket Sunucu Bilgileri
    var WS_URL = 'wss://hrmsocketonly.haremaltin.com:443';
    var prices = {};
    var socket = null;
    var reconnectInterval = 5000; // Bağlantı koparsa 5 saniyede bir yeniden deneme süresi

    var HaremAltin = {
        /**
         * Mevcut saklanan fiyat verilerini döndürür.
         * @returns {Object}
         */
        getPrices: function () {
            return prices;
        },

        /**
         * WebSocket bağlantısını başlatır.
         */
        init: function () {
            this.connect();
        },

        /**
         * Native WebSocket bağlantısını kurar ve olayları yönetir.
         */
        connect: function () {
            var self = this;

            try {
                // Socket.io kullanılmaz, native WebSocket tercih edilir.
                socket = new WebSocket(WS_URL);

                socket.onopen = function () {
                    console.log('Harem Altın Plugin: WebSocket bağlantısı başarıyla kuruldu.');
                };

                socket.onmessage = function (event) {
                    try {
                        var response = JSON.parse(event.data);

                        // Sunucudan gelen "price_changed" event'ini ayıkla
                        if (response.event === 'price_changed' && response.data) {
                            prices = response.data;

                            // window.HaremAltinOnUpdate callback fonksiyonu tanımlıysa tetikle
                            if (typeof window.HaremAltinOnUpdate === 'function') {
                                window.HaremAltinOnUpdate(prices);
                            }
                        }
                    } catch (e) {
                        console.warn('Harem Altın Plugin: Veri ayrıştırma hatası:', e);
                    }
                };

                socket.onclose = function () {
                    console.warn('Harem Altın Plugin: Bağlantı kapandı. ' + (reconnectInterval / 1000) + ' saniye içinde yeniden bağlanılıyor...');
                    setTimeout(function () {
                        self.connect();
                    }, reconnectInterval);
                };

                socket.onerror = function (error) {
                    console.warn('Harem Altın Plugin: WebSocket hatası oluştu:', error);
                    socket.close();
                };

            } catch (err) {
                console.warn('Harem Altın Plugin: WebSocket başlatılamadı:', err);
            }
        }
    };

    // Eklenti yüklendiğinde otomatik olarak bağlantıyı başlat
    HaremAltin.init();

    // Global nesneyi window üzerine ata
    window.HaremAltin = HaremAltin;

})(window);
