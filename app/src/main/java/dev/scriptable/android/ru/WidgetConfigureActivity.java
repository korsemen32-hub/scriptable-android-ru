package dev.scriptable.android.ru;

import android.app.Activity;
import android.appwidget.AppWidgetManager;
import android.content.Intent;
import android.os.Bundle;
import android.widget.ArrayAdapter;
import android.widget.Button;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.Spinner;
import android.widget.TextView;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;

/** Android launcher equivalent of Scriptable's per-widget script/parameter configuration. */
public final class WidgetConfigureActivity extends Activity {
    @Override public void onCreate(Bundle saved) {
        super.onCreate(saved);
        int widgetId = getIntent().getIntExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, AppWidgetManager.INVALID_APPWIDGET_ID);
        Intent result = new Intent().putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, widgetId); setResult(RESULT_CANCELED, result);
        if (widgetId == AppWidgetManager.INVALID_APPWIDGET_ID) { finish(); return; }
        LinearLayout panel = new LinearLayout(this); panel.setOrientation(LinearLayout.VERTICAL); int pad = Math.round(24 * getResources().getDisplayMetrics().density); panel.setPadding(pad, pad * 2, pad, pad); panel.setBackgroundColor(0xFFF4F6FB); setContentView(panel);
        TextView title = new TextView(this); title.setText("Настройка виджета"); title.setTextSize(24); title.setTextColor(0xFF202B40); panel.addView(title);
        TextView hint = new TextView(this); hint.setText("Для каждого виджета можно выбрать свой скрипт и параметры. В скрипте вызовите Script.setWidget(widget)."); hint.setPadding(0, pad, 0, pad); panel.addView(hint);
        try {
            JSONArray scripts = new ScriptRepository(this).list(); ArrayList<String> names = new ArrayList<>(); for (int i = 0; i < scripts.length(); i++) names.add(scripts.getJSONObject(i).optString("name", "Untitled"));
            if (names.isEmpty()) { hint.setText("Сначала в Scriptable Android создайте или импортируйте скрипт, затем добавьте виджет."); return; }
            Spinner script = new Spinner(this); script.setAdapter(new ArrayAdapter<>(this, android.R.layout.simple_spinner_dropdown_item, names)); panel.addView(script);
            EditText parameter = new EditText(this); parameter.setHint("Параметр виджета (args.widgetParameter)"); parameter.setSingleLine(false); panel.addView(parameter);
            String[] familyValues = {"small", "medium", "large", "extraLarge", "accessoryCircular", "accessoryRectangular", "accessoryInline"};
            Spinner family = new Spinner(this); family.setAdapter(new ArrayAdapter<>(this, android.R.layout.simple_spinner_dropdown_item, new String[]{"Малый", "Средний", "Большой", "Очень большой", "Круглый (на главном экране)", "Прямоугольный (на главном экране)", "Однострочный (на главном экране)"})); family.setSelection(1); panel.addView(family);
            for (int i = 0; i < scripts.length(); i++) if (scripts.getJSONObject(i).optString("id").equals(getSharedPreferences("widget-preview", MODE_PRIVATE).getString("script." + widgetId, ""))) script.setSelection(i);
            parameter.setText(getSharedPreferences("widget-preview", MODE_PRIVATE).getString("parameter." + widgetId, "")); String selectedFamily = getSharedPreferences("widget-preview", MODE_PRIVATE).getString("family." + widgetId, "medium"); for (int i = 0; i < familyValues.length; i++) if (selectedFamily.equals(familyValues[i])) family.setSelection(i);
            Button save = new Button(this); save.setText("Добавить / Сохранить виджет"); panel.addView(save); save.setOnClickListener(view -> {
                try { JSONObject chosen = scripts.getJSONObject(script.getSelectedItemPosition()); ScriptWidgetProvider.configure(this, widgetId, chosen.getString("id"), parameter.getText().toString(), familyValues[family.getSelectedItemPosition()]); setResult(RESULT_OK, result); finish(); }
                catch (Exception error) { hint.setText(error.getMessage()); }
            });
        } catch (Exception error) { hint.setText("Ошибка чтения скрипта: " + error.getMessage()); }
    }
}
