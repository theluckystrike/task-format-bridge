import { PluginSettingTab, type SettingDefinitionItem, type Setting } from 'obsidian';
import { sponsorsSettingItems, proNoticeKind, renderProValueCard } from './license/github-obsidian';
import { PRO_UI } from './pro';
import type TaskFormatBridgePlugin from './main';
import { helloSettingItems } from './hello/settings';
export class TaskFormatBridgeSettingTab extends PluginSettingTab {
 constructor(app: ConstructorParameters<typeof PluginSettingTab>[0], readonly plugin: TaskFormatBridgePlugin) { super(app, plugin); }
 getSettingDefinitions(): SettingDefinitionItem[] {
  // The product rows, then the "More from NoteMods" card (packages/hello).
  return [...this.productSettingDefinitions(), ...helloSettingItems()];
 }

 productSettingDefinitions(): SettingDefinitionItem[] {
  return [
   { name: 'Preview before conversion', desc: 'Choose a target from the command palette. Review the before and after text. Changed source text makes a preview expire.' },
   {
    name: 'Pro catalog value',
    visible: () => !this.plugin.pro || proNoticeKind(this.plugin.pro) === 'pitch',
    render: (setting: Setting) => {
     setting.settingEl.empty();
     renderProValueCard(setting.settingEl, {
      pluginId: 'task-format-bridge',
      surface: 'settings',
      detail: PRO_UI.proSummary,
      proFeatures: [
       'Run a folder-wide migration report across all notes in a folder.',
       'See per-file conversion counts and exact reasons for skipped lines.',
       'Jump straight from report rows to individual note conversion previews.',
      ],
     });
    },
   },
   ...(this.plugin.pro ? sponsorsSettingItems(this.plugin.pro, PRO_UI) : []),
  ];
 }
}
