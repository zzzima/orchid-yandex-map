<?php

declare(strict_types=1);

namespace Zima\YandexMap;

use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\Vite;
use Orchid\Platform\Dashboard;
use Orchid\Platform\OrchidServiceProvider;
use Zima\YandexMap\Types\LocaleType;

class YandexMapServiceProvider extends OrchidServiceProvider
{
    /**
     * Boot the application events.
     */
    public function boot(Dashboard $dashboard): void
    {
        $this->loadViewsFrom(__DIR__ . '/../resources/views', 'yandex-map');

        $this->publishes([
            __DIR__ . '/../config/yandex-map.php' => config_path('yandex-map.php'),
        ], 'yandex-map-config');

        $this->publishes([
            __DIR__ . '/../resources/js' => resource_path('js/orchid-yandex-map'),
        ], 'yandex-map-resources');
        $this->publishes([
            __DIR__ . '/../resources/css' => resource_path('css/orchid-yandex-map'),
        ], 'yandex-map-resources');

        $this->publishes([
            __DIR__ . '/../lang' => lang_path(),
        ], 'yandex-map-lang');

        parent::boot($dashboard);
    }

    /**
     * @return void
     */
    public function register(): void
    {
        $this->mergeConfigFrom(__DIR__ . '/../config/yandex-map.php', 'yandex-map');
    }

    /**
     * Define the scripts to be registered.
     *
     * @return string[]
     */
    public function scripts(): array
    {
        return [
            static::getYandexMapLink(),
        ];
    }

//    /**
//     * Define the stylesheets to be registered.
//     *
//     * @return string[]
//     */
//    public function stylesheets(): array
//    {
//        return [
//            Vite::asset('resources/css/orchid-yandex-map/app.css'),
//        ];
//    }

    /**
     * @return string
     */
    protected static function getYandexMapLink(): string
    {
        $apikey = config('yandex-map.api-key-map');
        $locale = self::getLocale();

        return "https://api-maps.yandex.ru/v3/?apikey={$apikey}&lang={$locale}";
    }

    /**
     * @return string
     */
    protected static function getLocale(): string
    {
        $locale = LocaleType::get(App::currentLocale());
        return $locale ?: LocaleType::get(LocaleType::EN);
    }
}
