const GEOCODING_URL = 'https://geocode-maps.yandex.ru/1.x';

export default class Geocoder {

    constructor ({ apikey, lang }){
        this.apikey = apikey;
        this.lang = lang;
    }

    async fetchGeoObject (geocode) {
        try {
            const queryString = new URLSearchParams({
                apikey: this.apikey,
                lang: this.lang,
                format: 'json',
                geocode: geocode
            }).toString();

            const url = `${GEOCODING_URL}/?${queryString}`;
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }

            const data = await response.json();

            const foundGeoObject = data.response.GeoObjectCollection.featureMember[0]?.GeoObject;

            if (!foundGeoObject) {
                throw new Error('GeoObject not found');
            }

            return foundGeoObject;
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    async geocodeByCoords (coordinates) {
        const geo = await this.fetchGeoObject(`${coordinates[0]},${coordinates[1]}`);
        return geo.metaDataProperty.GeocoderMetaData.Address.formatted ?? ''
    };

    async geocodeByAddress (address) {
        const geo = await this.fetchGeoObject(address);
        return geo.Point.pos.split(' ');
    };
}
