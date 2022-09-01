import {registerPlugin, Plugin} from "@capacitor/core";

// we can take advantage of TypeScript here!
interface NativePluginInterface extends Plugin {
    echo(options: { value: string }): Promise<{ value: string }>;
    NativeMethod: () => Promise<Record<"message", string>>;
    NotifyListeners: () => Promise<void>;
    scanDevices: () => Promise<void>;
    connectionManager: () => Promise<void>;
    CoonectionviewWillDisappear: () => Promise<void>;
    connectSpecifiDevice: (options: { udid: string }) => Promise<Record<"message", string>>;
    startMeasure: () => Promise<void>;
    stopMeasure: () => Promise<void>;
    callXsensfunc: (options: { name: string, paramOne:string }) => Promise<void>;
}

// it's important that both Android and iOS plugins have the same name
export const IonicNativePluginExample = registerPlugin<NativePluginInterface>(
    "IonicNativePluginExample"
);