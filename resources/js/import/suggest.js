const SUGGEST_URL = 'https://suggest-maps.yandex.ru/v1/suggest';

export default class Suggest {

    constructor ({ apikey, lang }){
        this.apikey = apikey;
        this.lang = lang;
    };

    async fetchData (term) {
        try {
            const queryString = new URLSearchParams({
                apikey: this.apikey,
                lang: this.lang,
                types: 'geo',
                text: term
            }).toString();

            const url = `${SUGGEST_URL}?${queryString}`;
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }

            const data = await response.json();

            let list = [];
            if (data.results.length > 0) {
                data.results.forEach( (item) => {
                    const text = item.title.text + (item.hasOwnProperty('subtitle') ? ', ' + item.subtitle.text : '');
                    list.push(text);
                });
            }

            return list;
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };
}

