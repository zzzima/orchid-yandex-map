import Geocoder from '../import/geocoder.js';
import Suggest from '../import/suggest.js';
import Map from '../import/map.js';

export default class extends window.Controller {
    timeout = null;

    connect() {
        let config = this.getConfig();

        this.registerServices();

        this.inputLat = document.getElementById(config.id + '-lat');
        this.inputLng = document.getElementById(config.id + '-lng');
        this.inputAddress = document.getElementById(config.id + '-address');
        this.dropdownAddress = document.getElementById(config.id + '-address-dropdown');;

        config.point = this.inputLat.value && this.inputLng.value ? [this.inputLat.value, this.inputLng.value] : null;

        this.map = new Map({config: config} );
        this.map.init();

        this.initTriggers();
        this.initHandlers();
    };

    getConfig () {
        const id = this.element.getAttribute('data-ymap-id') ?? 'ymap';
        const center = this.element.getAttribute('data-ymap-center') ?? '37.588144,55.733842';
        const zoom = this.element.getAttribute('data-ymap-zoom') ?? 14;
        const controls = this.element.getAttribute('data-ymap-controls') ?? '[]';

        return {
            id: id,
            zoom: zoom,
            center: center.split(','),
            controls: JSON.parse(controls),

            point: null,
        }
    }

    registerServices () {
        const params = JSON.parse(this.element.getAttribute('data-ymap-config') ?? '{}');

        this.geocoder = new Geocoder({
            apikey: params.map.apikey ?? '',
            lang: params.map.lang ?? ''
        });
        this.suggest = new Suggest({
            apikey: params.suggest.apikey ?? '',
            lang: params.map.lang ?? ''
        });
    }

    delay (callback) {
        clearTimeout(this.timeout);
        this.timeout = setTimeout(callback, 1000);
    }

    initTriggers () {
        let that = this;
        document.addEventListener("ymap.marker.added", function (e) {
            that.fillCoords(e.detail.coordinates);
        });
    }

    initHandlers () {
        let that = this;

        this.inputAddress.onkeyup = (event) => {
            let term = event.target.value;
            if (term.length > 2) {
                that.delay(function () {
                    that.loadHints(term);
                });
            }
        };

        this.element.addEventListener('click', function (event) {
            //suggest option clicked
            if (event.target.classList.contains('ymap-suggest-option')) {
                that.onHintSelect(event.target.innerText);
            }
        });
    };

    async fillCoords(coordinates) {
        this.inputLat.value = coordinates[0];
        this.inputLng.value = coordinates[1];

        this.inputAddress.value = await this.geocoder.geocodeByCoords(coordinates);
    };

    async loadHints (term) {
        const list = await this.suggest.fetchData(term);

        let items = [];
        this.dropdownAddress.innerHTML = null;

        list.forEach(function (val) {
            items.push('<li class="ymap-suggest-option">' + val + '</li>');
        });

        if (items.length > 0) {
            this.dropdownAddress.innerHTML = '<ul class="ymap-suggest">' + items.join('') + '</ul>';
        } else {
            this.dropdownAddress.innerHTML = '<small>No results found</small>';
        }
        this.dropdownAddress.style.display = 'block';
    }

    async onHintSelect (address) {
        this.inputAddress.value = address;
        this.dropdownAddress.style.display = 'none';

        const coordinates = await this.geocoder.geocodeByAddress(address);

        //fill in coordinates fields on form
        this.inputLat.value = coordinates[0];
        this.inputLng.value = coordinates[1];

        //add marker
        this.map.clearAll();
        this.map.addMarker(coordinates);
        this.map.centerAndZoom(coordinates);
    }
}

