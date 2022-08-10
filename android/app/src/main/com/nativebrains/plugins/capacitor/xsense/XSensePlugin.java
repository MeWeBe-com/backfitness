package com.nativebrains.plugins.capacitor.xsense;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.nativebrains.plugins.capacitor.xsense.interfaces.BatteryChangedInterface;
import com.nativebrains.plugins.capacitor.xsense.interfaces.DataChangedInterface;
import com.xsens.dot.android.sdk.events.XsensDotData;

@CapacitorPlugin(name = "XSense")
public class XSensePlugin extends Plugin {

    private XSense implementation = new XSense();

    @PluginMethod
    public void echo(PluginCall call) {
        String value = call.getString("value");

        JSObject ret = new JSObject();
        ret.put("value", implementation.echo(value));
        call.resolve(ret);
    }

    @PluginMethod
    public void initXsensDotSdk(PluginCall call) {
        implementation.initXsensDotSdk();
        call.resolve();
    }

    @PluginMethod
    public void setDataChangeCallback(PluginCall call) {
        implementation.setDataChangeCallback(new DataChangedInterface() {
            @Override
            public void onDataChanged(String address, XsensDotData data) {
                call.resolve("onXsensDotDataChanged() - address = " + address+", data = " + data );
            }
        });
        call.resolve("onXsensDotDataChanged() - address = " + address+", data = " + data );
    }

    @PluginMethod
    public void setBatteryChangedCallback(PluginCall call) {
        implementation.setBatteryChangedCallback(new BatteryChangedInterface() {
            @Override
            public void onBatteryChanged(String address, int status, int percentage) {
                call.resolve("onXsensDotBatteryChanged() - address = " + address + ", status = " + status + ", percentage = " + percentage);
            }
        });
        call.resolve("onXsensDotBatteryChanged() - address = " + address + ", status = " + status + ", percentage = " + percentage);
    }

}
