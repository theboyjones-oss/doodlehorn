package com.theboyjones.doodlehorn;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Vibrator;
import android.util.Base64;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.lang.reflect.InvocationHandler;
import java.lang.reflect.Method;
import java.lang.reflect.Proxy;

public class MainActivity extends Activity implements SensorEventListener {
    private WebView web;
    private FrameLayout root;
    private int top, bottom;
    private boolean pageReady;
    private SensorManager sensors;
    private Sensor tilt, spin;
    private boolean gravity, tiltWanted;
    private volatile String tiltNow = "";
    private final float[] g = new float[3];
    private String spinNow = "";
    private long tiltT;

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        // The gravity sensor ignores bumps and shakes; plain accelerometers get smoothed by hand below.
        sensors = (SensorManager) getSystemService(Context.SENSOR_SERVICE);
        if (sensors != null) {
            tilt = sensors.getDefaultSensor(Sensor.TYPE_GRAVITY);
            gravity = tilt != null;
            if (tilt == null) tilt = sensors.getDefaultSensor(Sensor.TYPE_ACCELEROMETER);
            // Lying on your side, gravity cannot feel a forward tip, so the turning sensor covers that.
            spin = sensors.getDefaultSensor(Sensor.TYPE_GAME_ROTATION_VECTOR);
        }
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.BLACK);
        web = new WebView(this);
        web.setBackgroundColor(Color.BLACK);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        root.addView(web, new FrameLayout.LayoutParams(-1, -1));
        setContentView(root);
        this.root = root;
        bars();
        registerBack();
        root.setOnApplyWindowInsetsListener(new View.OnApplyWindowInsetsListener() {
            @Override public WindowInsets onApplyWindowInsets(View v, WindowInsets in) {
                float d = getResources().getDisplayMetrics().density;
                int b = in.getSystemWindowInsetBottom(), rest = in.getStableInsetBottom();
                boolean keyboard = b > rest + 100 * d;
                FrameLayout.LayoutParams p = (FrameLayout.LayoutParams) web.getLayoutParams();
                int margin = keyboard ? b : 0;
                if (p.bottomMargin != margin) { p.bottomMargin = margin; web.setLayoutParams(p); }
                top = Math.round(in.getSystemWindowInsetTop() / d);
                bottom = keyboard ? 0 : Math.round(b / d);
                sendInsets();
                return in.consumeSystemWindowInsets();
            }
        });
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setTextZoom(100);
        s.setAllowContentAccess(false);
        s.setMediaPlaybackRequiresUserGesture(false);
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, String url) { return true; }
        });
        web.addJavascriptInterface(new Bridge(), "Native");
        web.loadUrl("file:///android_asset/www/index.html");
    }

    /** Draws behind the system bars; every screen in the game is dark at the edges. */
    private void bars() {
        root.setSystemUiVisibility(View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }

    /** Android 16 stops calling onBackPressed, so use the newer callback where it exists (API 33+). */
    private void registerBack() {
        if (Build.VERSION.SDK_INT < 33) return;
        try {
            Class<?> cb = Class.forName("android.window.OnBackInvokedCallback");
            Object me = Proxy.newProxyInstance(cb.getClassLoader(), new Class<?>[]{cb}, new InvocationHandler() {
                @Override public Object invoke(Object proxy, Method m, Object[] args) {
                    String n = m.getName();
                    if ("onBackInvoked".equals(n)) { onBackPressed(); return null; }
                    if ("equals".equals(n)) return proxy == args[0];
                    if ("hashCode".equals(n)) return System.identityHashCode(proxy);
                    return "toString".equals(n) ? "DoodlehornBack" : null;
                }
            });
            Object d = Activity.class.getMethod("getOnBackInvokedDispatcher").invoke(this);
            Class.forName("android.window.OnBackInvokedDispatcher").getMethod("registerOnBackInvokedCallback", int.class, cb).invoke(d, 0, me);
        } catch (ReflectiveOperationException ignored) { }
    }

    private void listen(boolean on) {
        if (sensors == null || tilt == null) return;
        sensors.unregisterListener(this);
        tiltT = 0;
        spinNow = "";
        if (on) {
            sensors.registerListener(this, tilt, SensorManager.SENSOR_DELAY_GAME);
            if (spin != null) sensors.registerListener(this, spin, SensorManager.SENSOR_DELAY_GAME);
        } else tiltNow = "";
    }

    @Override public void onSensorChanged(SensorEvent e) {
        if (spin != null && e.sensor.getType() == Sensor.TYPE_GAME_ROTATION_VECTOR) {
            float[] v = e.values;
            double w = v.length > 3 ? v[3] : Math.sqrt(Math.max(0, 1 - v[0] * v[0] - v[1] * v[1] - v[2] * v[2]));
            spinNow = "," + v[0] + "," + v[1] + "," + v[2] + "," + (float) w;
            return;
        }
        double dt = tiltT == 0 ? 1 : (e.timestamp - tiltT) / 1e9;
        tiltT = e.timestamp;
        float a = (float) (1 - Math.exp(-dt / (gravity ? 0.025 : 0.09)));
        for (int i = 0; i < 3; i++) g[i] += (e.values[i] - g[i]) * a;
        tiltNow = g[0] + "," + g[1] + "," + g[2] + spinNow;
    }

    @Override public void onAccuracyChanged(Sensor s, int a) { }

    private void js(final String code) {
        runOnUiThread(new Runnable() { @Override public void run() { if (web != null && pageReady) web.evaluateJavascript(code, null); } });
    }

    private void sendInsets() { js("HH.insets(" + top + "," + bottom + ")"); }

    @Override protected void onPause() {
        js("HH.onPause()");
        if (tiltWanted) listen(false);
        super.onPause();
    }

    @Override protected void onResume() { super.onResume(); if (tiltWanted) listen(true); js("HH.onResume()"); }

    @Override protected void onDestroy() {
        if (web != null) { WebView w = web; web = null; w.destroy(); }
        super.onDestroy();
    }

    @Override public void onBackPressed() {
        if (!pageReady || web == null) { finish(); return; }
        web.evaluateJavascript("HH.back()", new ValueCallback<String>() {
            @Override public void onReceiveValue(String v) { if (!"true".equals(v)) moveTaskToBack(true); }
        });
    }

    private File data(String k) { return new File(getFilesDir(), "s_" + k.replaceAll("[^A-Za-z0-9_]", "")); }

    private void launch(Intent i) { try { startActivity(i); } catch (ActivityNotFoundException ignored) { } }

    private class Bridge {
        @JavascriptInterface public void ready() {
            runOnUiThread(new Runnable() { @Override public void run() { pageReady = true; sendInsets(); } });
        }
        @JavascriptInterface public boolean hasTilt() { return tilt != null; }
        @JavascriptInterface public void tiltOn(final boolean on) {
            runOnUiThread(new Runnable() { @Override public void run() { tiltWanted = on; listen(on); } });
        }
        /** "x,y,z" of gravity in the phone's own axes, or empty until the first reading. */
        @JavascriptInterface public String tilt() { return tiltNow; }
        @JavascriptInterface public String load(String k) {
            File f = data(k);
            if (!f.isFile()) return null;
            try {
                FileInputStream in = new FileInputStream(f);
                try {
                    byte[] b = new byte[(int) f.length()];
                    int n = 0, r;
                    while (n < b.length && (r = in.read(b, n, b.length - n)) > 0) n += r;
                    return new String(b, 0, n, "UTF-8");
                } finally { in.close(); }
            } catch (IOException e) { return null; }
        }
        /** Writes to a spare file first, so a crash can never leave a half-written save. */
        @JavascriptInterface public synchronized void save(String k, String v) {
            File f = data(k);
            if (v == null || v.isEmpty()) { f.delete(); return; }
            File t = new File(f.getPath() + ".tmp");
            try {
                FileOutputStream o = new FileOutputStream(t);
                try { o.write(v.getBytes("UTF-8")); o.getFD().sync(); } finally { o.close(); }
                t.renameTo(f);
            } catch (IOException ignored) { t.delete(); }
        }
        @JavascriptInterface public void keepOn(final boolean on) {
            runOnUiThread(new Runnable() { @Override public void run() {
                if (on) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            } });
        }
        @JavascriptInterface public void haptic(int kind) {
            Vibrator v = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
            if (v == null) return;
            if (kind >= 3) v.vibrate(new long[]{0, 45, 70, 45}, -1); else v.vibrate(kind == 2 ? 35 : kind == 1 ? 18 : 8);
        }
        @JavascriptInterface public String version() {
            try { return getPackageManager().getPackageInfo(getPackageName(), 0).versionName; } catch (PackageManager.NameNotFoundException e) { return ""; }
        }
        @JavascriptInterface public void shareFile(String name, String mime, String b64) {
            File dir = new File(getCacheDir(), "share");
            dir.mkdirs();
            File[] old = dir.listFiles();
            if (old != null) for (File f : old) if (System.currentTimeMillis() - f.lastModified() > 86400000L) f.delete();
            File f = new File(dir, name.replaceAll("[^A-Za-z0-9_. -]", ""));
            try {
                FileOutputStream o = new FileOutputStream(f);
                try { o.write(Base64.decode(b64, Base64.DEFAULT)); } finally { o.close(); }
            } catch (IOException e) { return; }
            Uri u = new Uri.Builder().scheme("content").authority(getPackageName() + ".share").appendPath(f.getName()).build();
            Intent i = new Intent(Intent.ACTION_SEND).setType(mime).putExtra(Intent.EXTRA_STREAM, u).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            i.setClipData(ClipData.newRawUri(name, u));
            launch(Intent.createChooser(i, "Share your mountain"));
        }
    }
}
