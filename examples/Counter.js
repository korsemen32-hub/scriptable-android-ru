// Счётчик для Scriptable RU 0.2.1-ru3. Нажмите на число, чтобы прибавить 1.
const fm = FileManager.local();
const file = fm.joinPath(fm.documentsDirectory(), "widget-counter-v1.txt");
let count = fm.fileExists(file) ? Number(fm.readString(file)) || 0 : 0;
if (args.queryParameters.action === "plus") {
  count++;
  fm.writeString(file, String(count));
}
const widget = new ListWidget();
widget.backgroundColor = new Color("20344A");
widget.url = URLScheme.forRunningScript() + "&background=1&action=plus";
widget.addSpacer();
const value = widget.addText(String(count));
value.font = Font.boldSystemFont(36);
value.textColor = Color.white();
value.centerAlignText();
const hint = widget.addText("Нажмите, чтобы добавить 1");
hint.font = Font.systemFont(12);
hint.textColor = new Color("95E3CD");
hint.centerAlignText();
widget.addSpacer();
Script.setWidget(widget);
if (!config.runsInWidget) await widget.presentMedium();
