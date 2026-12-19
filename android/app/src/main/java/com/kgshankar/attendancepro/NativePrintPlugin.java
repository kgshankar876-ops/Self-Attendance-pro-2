package com.kgshankar.attendancepro;

import android.app.Activity;
import android.content.Context;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.webkit.PrintDocumentAdapter;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "NativePrint")
public class NativePrintPlugin extends Plugin {

    @PluginMethod
    public void print(PluginCall call) {
        Activity activity = getActivity();
        if (activity == null) {
            call.reject("Android print service is unavailable.");
            return;
        }

        String jobName = call.getString("jobName");
        if (jobName == null || jobName.trim().isEmpty()) {
            jobName = "Attendance Report";
        }
        final String printJobName = jobName;

        activity.runOnUiThread(() -> {
            PrintManager printManager =
                    (PrintManager) activity.getSystemService(Context.PRINT_SERVICE);
            if (printManager == null) {
                call.reject("Android print service is unavailable.");
                return;
            }

            try {
                PrintDocumentAdapter adapter =
                        getBridge().getWebView().createPrintDocumentAdapter(printJobName);
                printManager.print(
                        printJobName,
                        adapter,
                        new PrintAttributes.Builder().build()
                );
                call.resolve();
            } catch (RuntimeException error) {
                call.reject("Could not open the Android print dialog.", error);
            }
        });
    }
}
