package com.mymotion.assessment;

import static com.xsens.dot.android.sdk.models.XsensDotDevice.LOG_STATE_OFF;
import static com.xsens.dot.android.sdk.models.XsensDotDevice.LOG_STATE_ON;
import static com.xsens.dot.android.sdk.models.XsensDotPayload.PAYLOAD_TYPE_COMPLETE_EULER;
import static com.mymotion.assessment.utility.Extras.convertToJson;

import android.bluetooth.BluetoothDevice;
import android.bluetooth.le.ScanSettings;
import android.content.Context;
import android.os.Handler;
import android.os.Looper;
import android.util.Log;

import androidx.annotation.NonNull;

import com.getcapacitor.JSObject;
import com.xsens.dot.android.sdk.XsensDotSdk;
import com.xsens.dot.android.sdk.events.XsensDotData;
import com.xsens.dot.android.sdk.interfaces.XsensDotDeviceCallback;
import com.xsens.dot.android.sdk.interfaces.XsensDotScannerCallback;
import com.xsens.dot.android.sdk.models.FilterProfileInfo;
import com.xsens.dot.android.sdk.models.XsensDotDevice;
import com.xsens.dot.android.sdk.utils.XsensDotScanner;

import org.json.JSONException;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.HashMap;

import com.mymotion.assessment.interfaces.MyIonicCallbackInterface;

public class IonicNative implements XsensDotDeviceCallback, XsensDotScannerCallback {

    private static final String TAG = IonicNative.class.getSimpleName();

    public boolean startFlag;

    // A list contains tag and data from each sensor
    private ArrayList<HashMap<String, Object>> mDataList = new ArrayList<>();
    // A list contains XsensDotDevice
    private ArrayList<XsensDotDevice> mSensorConnectList = new ArrayList<>();
    // A list contains scanned Bluetooth device
    private ArrayList<HashMap<String, Object>> mScannedSensorList = new ArrayList<>(); // For sending back to Ionic
    // A list contains scanned Bluetooth device
    private ArrayList<BluetoothDevice> mScannedBlutoothList = new ArrayList<>(); // For inside Java usage
    // A variable for scanning flag
    private boolean mIsScanning = false;

    private XsensDotScanner mXsScanner;

    private MyIonicCallbackInterface myIonicCallbackInterface;

    public void setMyIonicCallbackInterface(MyIonicCallbackInterface myIonicCallbackInterface) {
        this.myIonicCallbackInterface = myIonicCallbackInterface;
    }

    public String echo(String value) {
        Log.i(TAG, value);
        return value;
    }

    public void connectionManager() {
        // Get the version name of SDK.
        String version = XsensDotSdk.getSdkVersion();
        Log.i(TAG, "connectionManager -> initXsensDotSdk() - version: " + version);

        // Enable this feature to monitor logs from SDK.
        XsensDotSdk.setDebugEnabled(true);
        // Enable this feature then SDK will start reconnection when the connection is lost.
        XsensDotSdk.setReconnectEnabled(true);
    }

    public void scanDevices(Context mContext) {
        disconnectAllDevices();
        clearDeviceList();

        mXsScanner = new XsensDotScanner(mContext, this);
        mXsScanner.setScanMode(ScanSettings.SCAN_MODE_BALANCED);
        mXsScanner.startScan();
        mIsScanning = true;
        StopScanAfterOneMinute();
    }

    public void disconnectAllDevices() {
        if (!mScannedSensorList.isEmpty()) {
            for (int i = 0; i < mScannedSensorList.size(); i++) {
                if (mScannedSensorList.get(i).get("status").equals("true")) {
                    mSensorConnectList.get(i).disconnect();
                }
            }
        }
    }

    public void clearDeviceList() {
        mSensorConnectList.clear();
        mScannedSensorList.clear();
        mScannedBlutoothList.clear();
    }

    public void connectSpecifiDevice(Context applicationContext, String value) {
        if (mIsScanning) {
            mXsScanner.stopScan();
            mIsScanning = false;
        }
        BluetoothDevice device = null;
        for (int i = 0; i < mScannedBlutoothList.size(); i++) {
            if (mScannedBlutoothList.get(i).getAddress().equals(value)) {
                device = mScannedBlutoothList.get(i);
            }
        }
        if (device != null) {
            XsensDotDevice xsDevice = new XsensDotDevice(applicationContext, device, this);
            addDevice(xsDevice);

            int foundedIndex = -1;

            for (HashMap<String, Object> map : mScannedSensorList) {
                if (map.get("macId").equals(device.getAddress())) {
                    foundedIndex++;
                    break;
                }
            }
            // The original connection state is Disconnected.
            HashMap<String, Object> map = new HashMap<>();
            map.put("name", device.getName());
            map.put("macId", device.getAddress());

            if (mScannedSensorList.get(foundedIndex).get("status") == "true") {
                mSensorConnectList.get(foundedIndex).disconnect();
                map.put("status", "false");
            } else {
                mSensorConnectList.get(foundedIndex).connect();
                map.put("status", "true");
            }

            mScannedSensorList.set(foundedIndex, map);

            myIonicCallbackInterface.scannedDevicesList(convertToJson(mScannedSensorList));
        }
    }

    /**
     * Add the XsensDotDevice to a list, the UID is mac address.
     *
     * @param xsDevice The XsensDotDevice object
     */
    private void addDevice(XsensDotDevice xsDevice) {

        if (mSensorConnectList == null) mSensorConnectList = new ArrayList<XsensDotDevice>();

        final ArrayList<XsensDotDevice> devices = mSensorConnectList;
        boolean isExist = false;

        for (XsensDotDevice _xsDevice : devices) {

            if (xsDevice.getAddress().equals(_xsDevice.getAddress())) {

                isExist = true;
                break;
            }
        }

        if (!isExist) devices.add(xsDevice);
    }

    private void StopScanAfterOneMinute() {
        // Stop Scanner After 1 minute
        final Handler handler = new Handler(Looper.getMainLooper());
        handler.postDelayed(new Runnable() {
            @Override
            public void run() {
                if (mIsScanning) {
                    mXsScanner.stopScan();
                    mIsScanning = false;
                }
            }
        }, 60000);
    }

    @Override
    public void onXsensDotScanned(BluetoothDevice device, int i) {
        Log.i(TAG, "onXsensDotScanned() - Name: " + device.getName() + ", Address: " + device.getAddress());

        // Use the mac address as UID to filter the same scan result.
        boolean isExist = false;
        for (BluetoothDevice mapDevice : mScannedBlutoothList) {
            if (mapDevice.getAddress().equals(device.getAddress()))
                isExist = true;
        }

        if (!isExist) {
            // The original connection state is Disconnected.
            HashMap<String, Object> map = new HashMap<>();
            map.put("name", device.getName());
            map.put("macId", device.getAddress());
            map.put("status", "false");

            mScannedSensorList.add(map);

            mScannedBlutoothList.add(device);

            myIonicCallbackInterface.scannedDevicesList(convertToJson(mScannedSensorList));
        }
    }

    @Override
    public void onXsensDotConnectionChanged(String s, int i) {

    }

    @Override
    public void onXsensDotServicesDiscovered(String address, int status) {

        Log.i(TAG, "onXsensDotServicesDiscovered() - address = " + address + ", status = " + status);
    }

    @Override
    public void onXsensDotFirmwareVersionRead(String address, String version) {

        Log.i(TAG, "onXsensDotFirmwareVersionRead() - address = " + address + ", version = " + version);
    }

    @Override
    public void onXsensDotTagChanged(String s, String s1) {

    }

    @Override
    public void onXsensDotBatteryChanged(String s, int i, int i1) {

    }

    @Override
    public void onXsensDotDataChanged(String address, XsensDotData xsensDotData) {

        Log.i("XsensDotData", String.valueOf(xsensDotData));
        JSONObject json = new JSONObject();

        try {

            JSONObject plots = new JSONObject();
            JSONObject data = new JSONObject();

            JSONObject orientation = new JSONObject();
            JSONObject freeAcc = new JSONObject();

            orientation.put("euler0", xsensDotData.getEuler()[0]);
            orientation.put("euler1", xsensDotData.getEuler()[1]);
            orientation.put("euler2", xsensDotData.getEuler()[2]);

            freeAcc.put("freeAccX", xsensDotData.getFreeAcc()[0]);
            freeAcc.put("freeAccY", xsensDotData.getFreeAcc()[1]);
            freeAcc.put("freeAccZ", xsensDotData.getFreeAcc()[2]);

            plots.put("orientation", orientation);
            plots.put("freeAcc", freeAcc);

            data.put("data", plots);
            data.put("deviceName", address);

            json.put("macID", data);

        } catch (JSONException e) {
            e.printStackTrace();
        }

        Log.i("XsensDotDataJSON", String.valueOf(json));

        myIonicCallbackInterface.plotConnectDeviceData(json);
    }

    @NonNull
    private ArrayList<HashMap<String, Object>> getDataFromXsense(XsensDotData xsensDotData) {
        ArrayList<HashMap<String, Object>> mList = new ArrayList<>();

        HashMap<String, Object> orientationMap = new HashMap<String, Object>();
        orientationMap.put("euler0", xsensDotData.getEuler()[0]);
        orientationMap.put("euler1", xsensDotData.getEuler()[1]);
        orientationMap.put("euler2", xsensDotData.getEuler()[2]);

        HashMap<String, Object> freeAccMap = new HashMap<String, Object>();
        orientationMap.put("freeAccX", xsensDotData.getFreeAcc()[0]);
        orientationMap.put("freeAccX", xsensDotData.getFreeAcc()[1]);
        orientationMap.put("freeAccX", xsensDotData.getFreeAcc()[2]);

        mList.add(orientationMap);
        mList.add(freeAccMap);

        return mList;
    }

    @Override
    public void onXsensDotInitDone(String address) {

        Log.i(TAG, "onXsensDotInitDone() - address = " + address);
    }

    @Override
    public void onXsensDotButtonClicked(String address, long timestamp) {

        Log.i(TAG, "onXsensDotButtonClicked() - address = " + address + ", timestamp = " + timestamp);
    }

    @Override
    public void onXsensDotPowerSavingTriggered(String address) {

        Log.i(TAG, "onXsensDotPowerSavingTriggered() - address = " + address);
    }

    @Override
    public void onReadRemoteRssi(String address, int rssi) {

        Log.i(TAG, "onReadRemoteRssi() - address = " + address + ", rssi = " + rssi);
    }

    @Override
    public void onXsensDotOutputRateUpdate(String address, int outputRate) {

        Log.i(TAG, "onXsensDotOutputRateUpdate() - address = " + address + ", outputRate = " + outputRate);
    }

    @Override
    public void onXsensDotFilterProfileUpdate(String address, int filterProfileIndex) {

        Log.i(TAG, "onXsensDotFilterProfileUpdate() - address = " + address + ", filterProfileIndex = " + filterProfileIndex);
    }

    @Override
    public void onXsensDotGetFilterProfileInfo(String address, ArrayList<FilterProfileInfo> filterProfileInfoList) {

        Log.i(TAG, "onXsensDotGetFilterProfileInfo() - address = " + address + ", size = " + filterProfileInfoList.size());
    }

    @Override
    public void onSyncStatusUpdate(String address, boolean isSynced) {

        Log.i(TAG, "onSyncStatusUpdate() - address = " + address + ", isSynced = " + isSynced);
    }


    public void stopMeasure() {
        startFlag = true;

        for (XsensDotDevice device : mSensorConnectList) {

            if (device.getConnectionState() == 0) {
                continue;
            }

            device.setLogState(LOG_STATE_OFF);
            device.stopMeasuring();
            device.setAutoPlot(false);
        }

    }

    public void startMeasure() {
        startFlag = true;

        for (XsensDotDevice device : mSensorConnectList) {

            if (device.getConnectionState() == 0) {
                continue;
            }

            device.setMeasurementMode(PAYLOAD_TYPE_COMPLETE_EULER);
            device.setLogState(LOG_STATE_ON);
            device.startMeasuring();
            device.setAutoPlot(true);
        }
    }
}
