@component($typeForm, get_defined_vars())
    <div data-controller="ymap"
         data-ymap-id="{{$id}}"
         data-ymap-zoom="{{$zoom}}"
         data-ymap-center="{{$center}}"
         data-ymap-controls="{{ json_encode($controls) }}"
         data-ymap-config="{{ json_encode($config) }}"
    >
        <div id="{{$id}}"
             class="osmap-map border mb-2 w-100"
             style="height: {{ $attributes['height'] }}; @if($hideMap ?? false) display: none; @endif"
        >

        </div>
        <div class="row mt-3" @if($hideSearch ?? false) style="display: none;" @endif>
            <div class="col-md">
                <label>{{ __('ymap.search') }}</label>
                <div class="ymap-dropdown">
                    <input class="form-control"
                           type="text"
                           id="{{$id}}-address"
                           name="{{$name}}[address]"
                           value="{{ $value['address'] ?? '' }}"
                    />
                    <div class="ymap-dropdown-content"
                         id="{{$id}}-address-dropdown"
                    >
                    </div>
                </div>
            </div>
        </div>
        <div class="row mt-3">
            <div class="col-md">
                <label for="{{$name}}[lat]">{{ __('ymap.latitude') }}</label>
                <input class="form-control"
                       id="{{$id}}-lat"
                       @if($required ?? false) required @endif
                       name="{{$name}}[lat]"
                       value="{{ $value['lat'] ?? '' }}"/>
            </div>
            <div class="col-md">
                <label for="{{$name}}[lng]">{{ __('ymap.longitude') }}</label>
                <input class="form-control"
                       id="{{$id}}-lng"
                       @if($required ?? false) required @endif
                       name="{{$name}}[lng]"
                       value="{{ $value['lng'] ?? '' }}"/>
            </div>
        </div>
    </div>
@endcomponent


