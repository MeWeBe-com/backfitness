package com.mymotion.assessment.interfaces;

import org.json.JSONObject;

public interface MyIonicCallbackInterface {
    void scannedDevicesList(String scannedDevicesList);
    void plotConnectDeviceData(JSONObject plotdata);
}
