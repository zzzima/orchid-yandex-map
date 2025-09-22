<?php

namespace Zima\YandexMap\Screen\Fields;

use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\Config;
use Orchid\Screen\Field;
use Zima\YandexMap\Types\LocaleType;

/**
 * Class YMap.
 *
 * @method YMap name(string $value = null)
 * @method YMap value($value = true)
 * @method YMap help(string $value = null)
 * @method YMap popover(string $value = null)
 * @method YMap zoom($value = true)
 * @method YMap center($value = null)
 * @method YMap height($value = '300px')
 * @method YMap title(string $value = null)
 * @method YMap required(bool $value = true)
 * @method YMap controls (array $value = [])
 * @method YMap hideMap(bool $value = false)
 * @method YMap hideSearch(bool $value = false)
 */
class YMap extends Field
{
    /**
     * @var string
     */
    protected $view = 'yandex-map::fields.ymap';

    /**
     * Default attributes value.
     *
     * @var array
     */
    protected $attributes = [
        'height' => '300px',
        'zoom'   => 14,
        'center' => '37.588144,55.733842',
        'config' => [],
    ];

    /**
     * Attributes available for a particular tag.
     *
     * @var array
     */
    protected $inlineAttributes = [
        'name',
        'required',
        'height',
    ];

    /**
     * Menu constructor.
     * Initializes the menu and sets default behaviors for rendering.
     */
    public function __construct()
    {
        $this
            ->addBeforeRender(function () {
                $config = $this->getConfig();

                $this
                    ->set('controls', $this->get('controls', []))
                    ->set('config', $config);
            });
    }

    /**
     * @return array[]
     */
    protected function getConfig(): array
    {
        $locale = App::currentLocale();
        return [
            'map' => [
                'apikey' => config('yandex-map.api-key-map'),
                'lang' => LocaleType::get($locale)
            ],
            'suggest' => [
                'apikey' => config('yandex-map.api-key-suggest'),
                'lang' => $locale,
            ]
        ];
    }
}
