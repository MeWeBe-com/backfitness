import Foundation
import Capacitor

@objc(IonicNativePluginExample)
public class IonicNativePluginExample: CAPPlugin {
    
    private let implementation = XSense()
    let nc = NotificationCenter.default
    
    @objc func DeviceList(notification: Notification){
        print("EVENT_LISTENER_NAME")
        self.notifyListeners("EVENT_LISTENER_NAMEQ", data: [
            "message":notification.userInfo!["message"]! as Any])
    }
    
    @objc func BATTERYUPDATE(notification: Notification){
        print("BATTERY_UPDATE")
        self.notifyListeners("BATTERY_UPDATE", data: [
            "message":notification.userInfo!["message"]! as Any])
    }

    
    @objc func connectionManager(_ call: CAPPluginCall){
        nc.removeObserver(self, name: Notification.Name("UserLoggedIn"), object: nil)
        nc.removeObserver(self, name: Notification.Name("BATTERY_UPDATE"), object: nil)
        implementation.connectionManager()
        nc.addObserver(self, selector: #selector(DeviceList), name: Notification.Name("UserLoggedIn"), object: nil)
        nc.addObserver(self, selector: #selector(BATTERYUPDATE), name: Notification.Name("BATTERY_UPDATE"), object: nil)
        call.resolve()
    }
    
    
    
    @objc func CoonectionviewWillDisappear(_ call: CAPPluginCall){
        implementation.CoonectionviewWillDisappear()
        call.resolve()
    }
    
    
    @objc func scanDevices(_ call: CAPPluginCall){
        
//        implementation.disconnectAll()
        implementation.scanDevices();
        call.resolve()
    }
    
    @objc func connectSpecifiDevice(_ call: CAPPluginCall){
        let value = call.getString("udid") ?? ""
        implementation.connectSpecifiDevice(udid: value)
        call.resolve()
    }
    
    @objc func disconnectAll(_ call: CAPPluginCall){
        implementation.disconnectAll()
        call.resolve()
    }
    
    @objc func handleStartButton(_ call: CAPPluginCall){
        implementation.handleStartButton()
        call.resolve()
    }
    
    @objc func disappearMeasuringScreen(_ call: CAPPluginCall){
        implementation.disappearMeasuringScreen()
        call.resolve()
    }
    @objc func startMeasure(_ call: CAPPluginCall){
        implementation.startFlag = true
        implementation.startMeasureSetOutPutRate { _ in
            self.implementation.startMeasure()
        }
        nc.addObserver(self, selector: #selector(DevicePlotData), name: Notification.Name("plotData"), object: nil)
        call.resolve()
    }
    @objc func stopMeasure(_ call: CAPPluginCall){
        implementation.startFlag = false
        implementation.stopMeasure()
        nc.removeObserver(self, name: NSNotification.Name("plotData"), object: nil)
        call.resolve()
    }
    
    @objc func DevicePlotData(notification: Notification){
        print("DEVICE_PLOT_DATA")
        self.notifyListeners("DEVICE_PLOT_DATA", data: [
            "message":notification.userInfo!["PlotData"]! as Any])
    }

    @objc func callXsensfunc(_ call: CAPPluginCall){
        let name = call.getString("name") ?? ""
        let paramOne = call.getString("paramOne") ?? ""

        switch name {
        case "setOutPutRate":
            implementation.setOutPutRate(rate: paramOne)
        case "startHeading":
            implementation.startHeading()
        default:
            print("No funccalled")
        }
        call.resolve()
    }
    

}
