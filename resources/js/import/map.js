const CONTROL_GEOLOCATION = 'geolocation';
const CONTROL_SCALE = 'scale';
const CONTROL_SEARCH = 'search';
const CONTROL_ZOOM = 'zoom';

// *** IMPORTS block ***
// Do this IMPORTS block before export class definition for YMap<...> classes to be global

// Промис `ymaps3.ready` будет зарезолвлен, когда загрузятся все компоненты основного модуля API
await ymaps3.ready;

const {
    YMap,
    YMapDefaultSchemeLayer,
    YMapDefaultFeaturesLayer,
    YMapListener,
    YMapControls,
    YMapScaleControl,
} = ymaps3;

// добавляем loader для пакета, где указываем из какого CDN загружать
ymaps3.import.registerCdn('https://cdn.jsdelivr.net/npm/{package}', [
    '@yandex/ymaps3-default-ui-theme@latest'
]);

// после этого можем импортировать компоненты из пакета в проект
const { YMapDefaultMarker, YMapZoomControl, YMapGeolocationControl, YMapSearchControl } = await ymaps3.import('@yandex/ymaps3-default-ui-theme');

// *** /IMPORTS block ***

export default class Map {
    map = null;
    marker = null;
//    defaultMarker = null;
    controls = {};

    constructor ({ config }){
        this.config = config;
    }

    init () {
        let that = this;

        this.defaultMarker = new YMapDefaultMarker({
            coordinates: this.config.center,
            size: 'normal',
            iconName: 'fallback'
        });

        // Handle map click events to build a route
        const handleMapClick = async (object, event) => {
            that.clearAll(); // Clear previous markers, routes, and nearby places
            that.addMarker(event.coordinates); // Add a new marker at the clicked location
        };

        // Иницилиазируем карту
        this.map = new YMap(
            // Передаём ссылку на HTMLElement контейнера
            document.getElementById(this.config.id),

            // Передаём параметры инициализации карты
            {
                location: {
                    // Координаты центра карты
                    center: (this.config.point ?? this.config.center),
                    // Уровень масштабирования
                    zoom: this.config.zoom
                }
            },

            [
                new YMapDefaultSchemeLayer({}),     // Add a layer for map
                new YMapDefaultFeaturesLayer({}),   // Add a layer for geo objects
                new YMapListener({
                    onClick: handleMapClick    // Set the click event handler for the map
                })
            ]
        );

        this.addControls();

        if (this.config.point) {
            this.addMarker(this.config.point);
        }
    }

    clearAll () {
        this.clearMarker(); // Clear the marker from the map
    }

    clearMarker () {
        // Clear the marker from the map
        console.log(this.marker);
        if (this.marker) {
            this.map.removeChild(this.marker); // Remove the marker from the map
            this.marker = null; // Reset the marker variable
        }
    }

    addMarker (coordinates) {
        // Очищаем все геообъекты одним методом

        this.marker = new YMapDefaultMarker({
            coordinates: coordinates,
            size: 'normal',
            iconName: 'fallback'
        });
        this.map.addChild(this.marker); // Add the marker to the map

        const event = new CustomEvent('ymap.marker.added', {
            detail: {
                coordinates: coordinates
            }
        });
        document.dispatchEvent(event);
    }

    addControls () {
        if (this.config.controls.includes(CONTROL_GEOLOCATION)) {
            this.map.addChild(
                (new YMapControls({position: 'top right'})).addChild(new YMapGeolocationControl({}))
            );
        }

        if (this.config.controls.includes(CONTROL_SCALE)) {
            this.map.addChild(
                (new YMapControls({position: 'bottom left'})).addChild(new YMapScaleControl({}))
            );
        }

        if (this.config.controls.includes(CONTROL_SEARCH)) {
            const searchResultHandler = (searchResult) => {
                this.updateSearchMarkers(searchResult);
            };

            this.map.addChild(
                new YMapControls({position: 'top left'}).addChild(
                    new YMapSearchControl({
                        searchResult: searchResultHandler
                    })
                )
            );
        }

        if (this.config.controls.includes(CONTROL_ZOOM)) {
            this.map.addChild(
                (new YMapControls({position: 'right'})).addChild(new YMapZoomControl({}))
            );
        }
    }

    updateSearchMarkers (searchResult) {
        this.clearMarker()

        const element = searchResult[0];
        this.addMarker(element.geometry.coordinates);
        this.centerAndZoom(element.geometry.coordinates, this.config.zoom);
    };

    centerAndZoom (center, zoom = null) {
        zoom = zoom ? zoom : this.config.zoom;
        this.map.update({
            location: {
                center: center,         // Центр карты.
                zoom: zoom,             // Уровень зума.
                duration: 200,          // Анимация карты займет 200 миллисекунд.
                easing: 'ease-in-out'   // Функция анимации изменения местоположения на карте.
            }
        });
    }
}
