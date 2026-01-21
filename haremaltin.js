/**
 * Harem Altın WebSocket Client
 * Native WebSocket kullanarak anlık fiyat verilerini çeker.
 * GitHub Pages ve tek JS dosyası kullanımı ile uyumludur.
 */

(function (window) {
    'use strict';

    var WS_URL = 'wss://hrmsocketonly.haremaltin.com:443';
    var prices = {};
    var socket = null;
    var reconnectInterval = 5000; // Bağlantı koparsa 5 saniyede bir dene

    var HaremAltin = {
        /**
         * Mevcut fiyat verilerini döndürür.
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
         * WebSocket bağlantısını kurar ve eventleri yönetir.
         */
        connect: function () {
            var self = this;

            try {
                socket = new WebSocket(WS_URL);

                socket.onopen = function () {
                    console.log('Harem Altın WebSocket bağlantısı kuruldu.');
                };

                socket.onmessage = function (event) {
                    try {
                        var response = JSON.parse(event.data);

                        // Sadece price_changed event'ini işle
                        if (response.event === 'price_changed' && response.data) {
                            prices = response.data;

                            // Eğer global bir callback tanımlanmışsa tetikle
                            if (typeof window.HaremAltinOnUpdate === 'function') {
                                window.HaremAltinOnUpdate(prices);
                            }
                        }
                    } catch (e) {
                        console.warn('Harem Altın veri ayrıştırma hatası:', e);
                    }
                };

                socket.onclose = function () {
                    console.warn('Harem Altın WebSocket bağlantısı kapandı. Yeniden bağlanılıyor...');
                    setTimeout(function () {
                        self.connect();
                    }, reconnectInterval);
                };

                socket.onerror = function (error) {
                    console.warn('Harem Altın WebSocket hatası:', error);
                    socket.close();
                };

            } catch (err) {
                console.warn('Harem Altın WebSocket başlatılamadı:', err);
            }
        }
    };

    // Otomatik başlat
    HaremAltin.init();

    // Global nesneyi dışa aktar
    window.HaremAltin = HaremAltin;

})(window);
