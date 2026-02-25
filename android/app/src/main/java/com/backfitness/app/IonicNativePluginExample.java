package com.backfitness.assessment;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import org.json.JSONObject;

import com.backfitness.assessment.interfaces.MyIonicCallbackInterface;


@CapacitorPlugin(name = "IonicNativePluginExample")
public class IonicNativePluginExample extends Plugin implements MyIonicCallbackInterface {

    private IonicNative implementation = new IonicNative();

    public IonicNativePluginExample() {
        implementation.setMyIonicCallbackInterface(this);
    }

    @PluginMethod
    public void echo(PluginCall call) {
        String value = call.getString("value");

        JSObject ret = new JSObject();
        ret.put("value", implementation.echo(value));
        call.resolve(ret);
    }

    @PluginMethod
    public void connectionManager(PluginCall call) {
        implementation.connectionManager();
        call.resolve();
    }

    @PluginMethod
    public void scanDevices(PluginCall call) {
        implementation.scanDevices(getActivity().getApplicationContext());
        call.resolve();
    }

    @PluginMethod
    public void connectSpecifiDevice(PluginCall call) {
        String value = (call.getString("udid") == null || call.getString("udid") == "null") ? "" : call.getString("udid");
        implementation.connectSpecifiDevice(getActivity().getApplicationContext(), value);
        call.resolve();
    }

    @PluginMethod
    public void startMeasure(PluginCall call) {
        implementation.startFlag = true;
        implementation.startMeasure();
        call.resolve();
    }

    @PluginMethod
    public void stopMeasure(PluginCall call) {
        implementation.startFlag = false;
        implementation.stopMeasure();
        call.resolve();
    }

    @PluginMethod
    public void callXsensfunc(PluginCall call) {
        String name = (call.getString("name") == null || call.getString("name") == "null") ?
                "" : call.getString("name");
        String paramOne = (call.getString("paramOne") == null || call.getString("paramOne") == "null") ?
                "" : call.getString("paramOne");

        switch (name) {
            case "setOutPutRate":
                implementation.setOutputRate(Integer.parseInt(paramOne));
                break;
            case "startHeading":
                implementation.startHeading();
        }
    }

    @Override
    public void scannedDevicesList(String scannedDevicesList) {
        JSObject result = new JSObject();
        result.put("message", scannedDevicesList);
        notifyListeners("EVENT_LISTENER_NAMEQ", result);
    }

    @Override
    public void plotConnectDeviceData(JSONObject plotdata) {
        JSObject result = new JSObject();
        result.put("message", plotdata);
        notifyListeners("DEVICE_PLOT_DATA", result);
    }
}