import { Injectable } from '@angular/core';
import { FirebaseCrashlytics } from '@capacitor-community/firebase-crashlytics';

@Injectable({
  providedIn: 'root'
})
export class CrashlyticsService {

  constructor() { }

  crash = async () => {
    await FirebaseCrashlytics.crash({ message: 'Test' });
  };

  setContext = async (val) => {
    await FirebaseCrashlytics.setContext({
      key: 'page',
      value: val,
      type: 'string'
    });
  };

  setUserId = async (id) => {
    await FirebaseCrashlytics.setUserId({
      userId: id
    });
  };

  addLogMessage = async () => {
    await FirebaseCrashlytics.addLogMessage({
      message: 'Test'
    });
  };

  setEnabled = async () => {
    await FirebaseCrashlytics.setEnabled({
      enabled: true,
    });
  };

  isEnabled = async () => {
    const result = await FirebaseCrashlytics.isEnabled();
    return result.enabled;
  };

  didCrashDuringPreviousExecution = async () => {
    const result = await FirebaseCrashlytics.didCrashDuringPreviousExecution();
    return result.crashed;
  };

  sendUnsentReports = async () => {
    await FirebaseCrashlytics.sendUnsentReports();
  };

  deleteUnsentReports = async () => {
    await FirebaseCrashlytics.deleteUnsentReports();
  };

  recordException = async () => {
    await FirebaseCrashlytics.recordException({
      message: 'This is a non-fatal message.'
    });
  };
}
