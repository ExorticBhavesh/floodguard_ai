import { BleClient } from '@capacitor-community/bluetooth-le';

export async function initializeBluetooth() {
  await BleClient.initialize();
}

export async function requestPermissions() {
  await BleClient.requestLEScan({
    allowDuplicates: true
  }, () => {});
}

export async function startScanning(onSOS: () => void) {

  await BleClient.requestLEScan(
    {
      allowDuplicates: true
    },
    (result) => {

      const name = result.localName;

      if (name === "FLOOD_SOS") {
        onSOS();
      }

    }
  );

}
export async function sendSOS() {

  await BleClient.startAdvertising({
    name: "FLOOD_SOS",
    serviceUUIDs: ["12345678-1234-1234-1234-1234567890ab"]
  });

}