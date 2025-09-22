<?php

namespace Zima\YandexMap\Types;

class LocaleType extends AbstractType
{
    public const RU = 'ru';

    public const EN = 'en';

    /**
     * @return string[]
     */
    protected static function getTypes(): array
    {
        return [
            self::RU => 'ru_RU',
            self::EN => 'en_US',
        ];
    }
}
