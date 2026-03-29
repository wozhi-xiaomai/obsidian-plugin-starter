import { Notice, Plugin } from 'obsidian';

export default class ObsidianPluginStarter extends Plugin {
  async onload() {
    console.log('Loading Obsidian Plugin Starter');

    this.addCommand({
      id: 'say-hello',
      name: 'Say hello',
      callback: () => {
        new Notice('Hello from Obsidian Plugin Starter 👋');
      },
    });

    new Notice('Obsidian Plugin Starter loaded');
  }

  onunload() {
    console.log('Unloading Obsidian Plugin Starter');
  }
}
