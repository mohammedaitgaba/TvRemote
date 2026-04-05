package com.tvremote.app;

import android.content.Context;
import android.hardware.ConsumerIrManager;
import com.facebook.react.bridge.*;
import com.facebook.react.modules.core.DeviceEventManagerModule;

public class IRBlasterModule extends ReactContextBaseJavaModule {
    private final ReactApplicationContext reactContext;
    private ConsumerIrManager irManager;

    public IRBlasterModule(ReactApplicationContext reactContext) {
        super(reactContext);
        this.reactContext = reactContext;
        this.irManager = (ConsumerIrManager) reactContext.getSystemService(Context.CONSUMER_IR_SERVICE);
    }

    @Override
    public String getName() {
        return "IRBlaster";
    }

    @ReactMethod
    public void hasIrEmitter(Promise promise) {
        if (irManager != null) {
            promise.resolve(irManager.hasIrEmitter());
        } else {
            promise.resolve(false);
        }
    }

    @ReactMethod
    public void getCarrierFrequencies(Promise promise) {
        if (irManager == null || !irManager.hasIrEmitter()) {
            promise.reject("NO_IR", "Device does not have IR emitter");
            return;
        }

        try {
            android.hardware.ConsumerIrManager.CarrierFrequencyRange[] ranges = irManager.getCarrierFrequencies();
            WritableArray frequencies = Arguments.createArray();
            for (android.hardware.ConsumerIrManager.CarrierFrequencyRange range : ranges) {
                WritableMap map = Arguments.createMap();
                map.putInt("min", range.getMinFrequency());
                map.putInt("max", range.getMaxFrequency());
                frequencies.pushMap(map);
            }
            promise.resolve(frequencies);
        } catch (Exception e) {
            promise.reject("ERROR", e.getMessage());
        }
    }

    @ReactMethod
    public void transmit(int carrierFrequency, ReadableArray pattern, Promise promise) {
        if (irManager == null || !irManager.hasIrEmitter()) {
            promise.reject("NO_IR", "Device does not have IR emitter");
            return;
        }

        try {
            int[] patternArray = new int[pattern.size()];
            for (int i = 0; i < pattern.size(); i++) {
                patternArray[i] = pattern.getInt(i);
            }
            irManager.transmit(carrierFrequency, patternArray);
            promise.resolve(true);
        } catch (Exception e) {
            promise.reject("TRANSMIT_ERROR", e.getMessage());
        }
    }
}
