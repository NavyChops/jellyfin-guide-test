using System;
using System.Net.Http;
using System.Text;
using System.Text.Json;
using System.Threading.Tasks;
using Microsoft.Extensions.Logging;
using Jellyfin.Plugin.Template.Configuration;

namespace Jellyfin.Plugin.Template.Services
{
    public class GeminiMetadataService
    {
        private readonly IHttpClientFactory _httpClientFactory;
        private readonly ILogger<GeminiMetadataService> _logger;

        public GeminiMetadataService(IHttpClientFactory httpClientFactory, ILogger<GeminiMetadataService> logger)
        {
            _httpClientFactory = httpClientFactory;
            _logger = logger;
        }

        public async Task<string> EnrichMetadata(string title, string overview)
        {
            var config = Plugin.Instance.Configuration;
            if (string.IsNullOrEmpty(config.GeminiApiKey))
            {
                _logger.LogWarning("Gemini API Key is not configured.");
                return overview;
            }

            try
            {
                var client = _httpClientFactory.CreateClient();
                var url = $"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={config.GeminiApiKey}";

                var requestBody = new
                {
                    contents = new[]
                    {
                        new
                        {
                            parts = new[]
                            {
                                new { text = $"Enrich the following movie/show metadata. Title: {title}. Current Overview: {overview}. Provide a compelling, cinematic summary and relevant genre tags." }
                            }
                        }
                    }
                };

                var json = JsonSerializer.Serialize(requestBody);
                var content = new StringContent(json, Encoding.UTF8, "application/json");

                var response = await client.PostAsync(url, content);
                response.EnsureSuccessStatusCode();

                var responseString = await response.Content.ReadAsStringAsync();
                // Note: In a real implementation, you would parse the specific Gemini JSON response structure here.
                _logger.LogInformation("Successfully enriched metadata using Gemini API.");
                
                return responseString; 
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error calling Gemini API for metadata enrichment.");
                return overview;
            }
        }
    }
}
