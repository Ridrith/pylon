// Native bridge: exposes Capacitor plugins to the single-file app as window.NB.
// In a normal browser NB.native is false and the app uses Web Bluetooth instead.
import { Capacitor, SystemBars } from '@capacitor/core';
import { BleClient } from '@capacitor-community/bluetooth-le';
import { BluetoothSerial } from '@e-is/capacitor-bluetooth-serial';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { KeepAwake } from '@capacitor-community/keep-awake';
import { TextToSpeech } from '@capacitor-community/text-to-speech';
import { App } from '@capacitor/app';
import { Haptics } from '@capacitor/haptics';

window.NB = {
  native: Capacitor.isNativePlatform(),
  platform: Capacitor.getPlatform(),
  BleClient, BluetoothSerial, Filesystem, Directory, Encoding, Share, KeepAwake, TextToSpeech, App, Haptics, SystemBars,
};
