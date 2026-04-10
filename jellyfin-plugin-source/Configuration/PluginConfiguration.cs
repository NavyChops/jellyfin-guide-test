using MediaBrowser.Model.Plugins;

namespace Jellyfin.Plugin.Template.Configuration
{
    public class PluginConfiguration : BasePluginConfiguration
    {
        public string GeminiApiKey { get; set; } = string.Empty;
        public bool EnableAutoEnrichment { get; set; } = true;
    }
}
