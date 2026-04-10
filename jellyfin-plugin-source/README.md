# Jellyfin TV Guide Plugin

This plugin integrates a custom TV Guide interface into Jellyfin and uses the Gemini API for metadata enrichment.

## Features
- **Genre-Based Channels:** Automatically categorizes your library into Movie and TV channels by genre.
- **Gemini AI Enrichment:** Uses Google's Gemini API to enhance movie and show descriptions.
- **Traditional TV Scheduling:** Implements 6-hour block scheduling to prevent repetitive content and maintain a broadcast feel.

## How to Build
1. Ensure you have the [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0) installed.
2. Open a terminal in this directory.
3. Run the following command:
   ```bash
   dotnet publish -c Release -o ./publish
   ```
4. Copy the contents of the `./publish` folder to your Jellyfin `plugins` directory.
5. Restart Jellyfin.

## Configuration
1. Go to the Jellyfin Dashboard.
2. Navigate to **Plugins**.
3. Select **Jellyfin TV Guide**.
4. Enter your **Gemini API Key** (obtained from Google AI Studio).
5. Save the configuration.

## Dependencies
- This plugin uses `System.Net.Http` for API communication.
- It targets `net8.0` and requires Jellyfin 10.9.0 or later.
