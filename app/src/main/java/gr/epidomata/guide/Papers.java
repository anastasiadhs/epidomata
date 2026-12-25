package gr.epidomata.guide;

import android.app.Activity;
import android.content.ContentValues;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.CancellationSignal;
import android.os.Environment;
import android.os.ParcelFileDescriptor;
import android.print.PageRange;
import android.print.PrintAttributes;
import android.print.PrintDocumentAdapter;
import android.print.PrintDocumentInfo;
import android.print.PrintManager;
import android.provider.MediaStore;
import android.util.Base64;
import android.widget.Toast;

import androidx.core.content.FileProvider;

import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;

/** Saves, prints or sends a PDF that the page has made. */
final class Papers {
    private static final String PDF = "application/pdf";

    private Papers() { }

    static void handle(Activity a, String name, String base64, String how) {
        byte[] pdf = Base64.decode(base64, Base64.DEFAULT);
        String file = name.replaceAll("[^\\p{L}\\p{N} .\\-]", "");
        try {
            if ("print".equals(how)) print(a, file, pdf);
            else if ("share".equals(how) || Build.VERSION.SDK_INT < 29) share(a, file, pdf);
            else save(a, file, pdf);
        } catch (Exception e) {
            Toast.makeText(a, R.string.file_error, Toast.LENGTH_LONG).show();
        }
    }

    private static void save(Activity a, String file, byte[] pdf) throws Exception {
        if (Build.VERSION.SDK_INT < 29) return;
        ContentValues v = new ContentValues();
        v.put(MediaStore.MediaColumns.DISPLAY_NAME, file);
        v.put(MediaStore.MediaColumns.MIME_TYPE, PDF);
        v.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS);
        Uri u = a.getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, v);
        try (OutputStream o = a.getContentResolver().openOutputStream(u)) { o.write(pdf); }
        Toast.makeText(a, R.string.file_saved, Toast.LENGTH_LONG).show();
    }

    private static File folder(Activity a) { return new File(a.getCacheDir(), "papers"); }

    /** Copies made for sending are removed the next time the app opens. */
    static void clean(Activity a) {
        File[] old = folder(a).listFiles();
        if (old != null) for (File f : old) f.delete();
    }

    private static void share(Activity a, String file, byte[] pdf) throws Exception {
        clean(a);
        folder(a).mkdirs();
        File f = new File(folder(a), file);
        try (FileOutputStream o = new FileOutputStream(f)) { o.write(pdf); }
        Uri u = FileProvider.getUriForFile(a, a.getPackageName() + ".papers", f);
        Intent i = new Intent(Intent.ACTION_SEND).setType(PDF).putExtra(Intent.EXTRA_STREAM, u).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
        i.setClipData(android.content.ClipData.newRawUri("", u));
        a.startActivity(Intent.createChooser(i, file));
    }

    private static void print(Activity a, final String file, final byte[] pdf) {
        PrintManager pm = a.getSystemService(PrintManager.class);
        pm.print(file, new PrintDocumentAdapter() {
            @Override
            public void onLayout(PrintAttributes was, PrintAttributes now, CancellationSignal stop, LayoutResultCallback back, Bundle extras) {
                if (stop.isCanceled()) { back.onLayoutCancelled(); return; }
                back.onLayoutFinished(new PrintDocumentInfo.Builder(file).setContentType(PrintDocumentInfo.CONTENT_TYPE_DOCUMENT).build(), !now.equals(was));
            }

            @Override
            public void onWrite(PageRange[] pages, ParcelFileDescriptor to, CancellationSignal stop, WriteResultCallback back) {
                try (FileOutputStream o = new FileOutputStream(to.getFileDescriptor())) {
                    o.write(pdf);
                    back.onWriteFinished(new PageRange[]{PageRange.ALL_PAGES});
                } catch (Exception e) {
                    back.onWriteFailed(e.getMessage());
                }
            }
        }, new PrintAttributes.Builder().setMediaSize(PrintAttributes.MediaSize.ISO_A4).build());
    }
}
