import Foundation
import UIKit
import XsensDotSdk

@objc public class XSense: NSObject, XsensDotConnectionDelegate {
    
    
    var deviceList = [XsensDotDevice]()
    var connectList = [XsensDotDevice]()
    var newDeviceList = [[String:Any]]()
    let nc = NotificationCenter.default
    var startFlag = false
    var syncEnable = false
    var scanTrue = false
    
    
    
    @objc func connectionManager(){
        XsensDotConnectionManager.setConnectionDelegate(self)
        XsensDotLog.setLogEnable(true)
        XsensDotReconnectManager.setEnable(true)
        addObservers()
    }
    
    @objc func CoonectionviewWillDisappear(){
        XsensDotConnectionManager.stopScan()
    }
    
    
    @objc func scanDevices(){
        
        if !XsensDotConnectionManager.managerStateIsPoweredOn() {
            print("Please enable bluetoooth first")
            return
        }
        
        //        deviceList.removeAll()
        //        newDeviceList.removeAll()
        
        if connectList.count != 0 && !deviceList.contains(where: {connectList.contains($0)}){
            
            deviceList += connectList
        }
        
        scanTrue = true
        XsensDotConnectionManager.scan()
        
        
        
        
    }
    
    
    public func connectSpecifiDevice(udid:String) {
        
        let _ = deviceList.first { device in
            if device.macAddress == udid && !device.stateIsConnected(){
                
                addObservers()
                print("conncted")
                device.battery?.value
                connectList.append(device)
                /// connect a sensor
                XsensDotConnectionManager.connect(device)
                /// add to DevicePool.
                /// Reconnection has Two conditions,please also unbind it after disconnected .
                /// 1. [XsensDotReconnectManager setEnable:YES];
                /// 2. [XsensDotDevicePool bindDevice:device]
                XsensDotDevicePool.bindDevice(device)
                
                
                print("bind")
                
                
            }
            else {
                connectList.removeAll()
                /// Disconnect the sensor
                XsensDotConnectionManager.disconnect(device)
                /// Remove from the DevicePool
                XsensDotDevicePool.unbindDevice(device)
                removObserverSpecifiDevice(id:device)
                print("unbind")
            }
            
            return true;
        }
        
        
        
    }
    
    public func onScanCompleted() {
        
        
        
        print("Device ScanCompleted\(deviceList) +|+ \(newDeviceList)")
        
        
        
        nc.post(name: Notification.Name("UserLoggedIn"), object: nil, userInfo: ["message":newDeviceList]);
        scanTrue = false
        
        
    }
    
    func disconnectAll(){
        for item in connectList{
            print("item.displayName()-><-\(item.displayName())")
            XsensDotConnectionManager.disconnect(item)
            /// Remove from the DevicePool
            XsensDotDevicePool.unbindDevice(item)
        }
    }
    func DeviceStopScan(){
        print("Device Stop Scan ")
        XsensDotConnectionManager.stopScan()
    }
    
    public func onDeviceConnectFailed(_ device: XsensDotDevice) {
        print("Device Connect Failed:\n Device macAddress:\(device.macAddress) -|- Device Name:\(device.displayName())")
    }
    
    public func onDeviceDisconnected(_ device: XsensDotDevice) {
        print("Device Disconnected:\n Device macAddress:\(device.macAddress) -|- Device Name:\(device.displayName())")
        
        for (index,element) in newDeviceList.enumerated(){
            if element["macId"] as! String == device.macAddress {
                let finalList = ["name":device.displayName(),"macId":device.macAddress,"status":"\(device.stateIsConnected())"]
                newDeviceList[index] = finalList
                break
            }
            
            
        }
        nc.post(name: Notification.Name("UserLoggedIn"), object: nil, userInfo: ["message":newDeviceList]);
        
    }
    
    
    public func onDeviceConnectSucceeded(_ device: XsensDotDevice) {
        print("Device Connect Succeeded:\n Device macAddress:\(device.macAddress) -|- Device Name:\(device.displayName())")
        
        
        
        
        for (index,element) in newDeviceList.enumerated(){
            if element["macId"] as! String == device.macAddress {
                let finalList = ["name":device.displayName(),"macId":device.macAddress,"status":"\(device.stateIsConnected())","battery":"\(device.battery?.chargeState)"]
                newDeviceList[index] = finalList
                break
            }
            
        }
        nc.post(name: Notification.Name("UserLoggedIn"), object: nil, userInfo: ["message":newDeviceList]);
        // handleStartButton()
        
    }
    
    public func onDiscover(_ device: XsensDotDevice) {
        print("Device Discover:\n Device macAddress:\(device.macAddress) -|- Device Name:\(device.displayName())")
        if !deviceList.contains(device) {
            deviceList.append(device)
            let finalList = ["name":device.displayName(),"macId":device.macAddress,"status":"\(device.stateIsConnected())","battery":"\(device.battery?.chargeState)"]
            newDeviceList.append(finalList)
            
            print("new device found \(newDeviceList.count) -> \(device.displayName())\(device.macAddress)\(device.stateIsConnected())")
        }
        
        
    }
    
    //MARK: - Handle Measure
    // drop down show measuring function
    // on click open new page and show the start button
    // after click on start button device will start the measuring part
    // after measureing device will store the data
    
    func stopMeasure(){
        
        self.startFlag = false;
        for devices in connectList
        {
            devices.plotMeasureEnable = false
        }
        
    }
    
    func disappearMeasuringScreen(){
        stopMeasure()
    }
    
    func handleStartButton()
    {
        if self.startFlag
        {
            stopMeasure()
        }
        else
        {
            if syncEnable
            {
                startSync()
            }
            else
            {
                startMeasure()
            }
        }
    }
    
    
    func startSync(){
        
        let block:XsensDotSyncResultBolck = { array in
            for item in array {
                print("XsensDotSyncResultBolck->\(item)")
            }
            
        }
        XsensDotSyncManager.startSync(deviceList, result: block)
    }
    
    /// Start the real-time streaming
    /// This will start after sychronization success
    ///
    func startMeasureSetOutPutRate(completion: @escaping (Bool) -> Void){
        
        
        let group = DispatchGroup()
        for device in self.connectList {
            group.enter()
            if let rate = UserDefaults.standard.value(forKey: "OutRate") as? String {
                device.setOutputRate(Int32(rate) ?? 30, filterIndex: device.filterIndex)
                group.leave()
            }else{
                device.setOutputRate(Int32(30), filterIndex: device.filterIndex)
                group.leave()
            }
        }
        
        group.wait()
        completion(true)
        
    }
    func startMeasure()
    {
        self.startFlag = true
        //        9990593284
        //        self.tableView.hidden = NO;
        //        var rates = ""
        //        if let rate = UserDefaults.standard.value(forKey: "OutRate") as? String {
        //            rates = rate
        //
        //        }else{
        //            rates = "30"
        //
        //        }
        //
        for device in self.connectList
        {
            device.plotMeasureMode = XSBleDevicePayloadMode.completeEuler//XSBleDevicePayloadCompleteEuler;
            device.plotLogEnable = true
            device.plotMeasureEnable = true
            //            device.setOutputRate(Int32(rates)!, filterIndex: device.filterIndex)
            device.setDidParsePlotDataBlock { data in
                
                let dataWithID = ["macID":["deviceName": device.macAddress,"outPutRate":device.outputRate,"data":["orientation":
                                                                                                                    ["euler0":data.euler0,
                                                                                                                     "euler1":data.euler1,
                                                                                                                     "euler2":data.euler2]
                                                                                                                  ,"freeAcc":
                                                                                                                    ["freeAccX":data.freeAccX,
                                                                                                                     "freeAccY":data.freeAccY,
                                                                                                                     "freeAccZ":data.freeAccZ]
                                                                                                                 ]]]
                
                self.nc.post(name: Notification.Name("plotData"), object: nil, userInfo: ["PlotData":dataWithID]);
                //                print("orientation | \(data.euler0), \(data.euler1), \(data.euler2)")
                //                print("freeAcc | \(data.freeAccX), \(data.freeAccY), \(data.freeAccZ)")
                
            }
        }
        
    }
    
    
    
    
    
    
    
    
    func setOutPutRate(rate:String){
        UserDefaults.standard.setValue(rate, forKey: "OutRate")
        
        
    }
    
    
    /// Start heading reset or revert
    func startHeading()
    {
        for device in connectList {
            if (device.isSupportHeadingReset)
            {
                
                device.headingResetResult = { [self] result in
                    print("Heading result \(result)")
                    result != 0 ? true : false
                    
                }
                
                if (device.headingStatus == .xrmHeading)
                {
                    device.startHeadingRevert()
                }
                else if (device.headingStatus == .xrmDefaultAlignment ||
                         device.headingStatus == .xrmNone){
                    device.startHeadingReset()
                }
            }
        }
    }
    
    @objc func onDeviceBatteryUpdated(_ sender: Notification?) {
        
        
        
//        if scanTrue {
//            return
//        }
        for (index,element) in deviceList.enumerated(){
            if newDeviceList[index]["macId"] as! String == element.macAddress {
                let finalList = ["name":element.displayName(),
                                 "macId":element.macAddress,
                                 "status":"\(element.stateIsConnected())",
                                 "battery":"\(element.battery!.chargeState ? "Charging \(element.battery!.value)%" : "\(element.battery!.value)%")"]
                newDeviceList[index] = finalList
            }
            
        }
        nc.post(name: Notification.Name("BATTERY_UPDATE"), object: nil, userInfo: ["message":newDeviceList]);
        
        
    }
    
    func addObservers() {
        let center = NotificationCenter.default
        center.addObserver(self, selector: #selector(onDeviceBatteryUpdated), name: Notification.Name(kXsensDotNotificationDeviceBatteryDidUpdate), object: nil)
        
    }
    
    func removObserverSpecifiDevice(id:XsensDotDevice){
        NotificationCenter.default.removeObserver(self, name: Notification.Name(kXsensDotNotificationDeviceBatteryDidUpdate), object: nil)
    }
}
