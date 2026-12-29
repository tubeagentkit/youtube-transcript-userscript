# YouTube Transcript Button

A userscript that adds a **Transcript** button next to the like and share buttons on YouTube videos and Shorts. One click opens the video's full transcript, with timestamps, in a new tab on [GetYouTubeTranscript](https://getyoutubetranscript.com/), where you can read it, search it, copy it or download it.

![The Transcript button in the YouTube action row](assets/screenshot.png)

## Install

1. Install a userscript manager: [Tampermonkey](https://www.tampermonkey.net/), [Violentmonkey](https://violentmonkey.github.io/) or [Greasemonkey](https://www.greasespot.net/).
2. Open the install link: **[youtube-transcript-button.user.js](https://raw.githubusercontent.com/tubeagentkit/youtube-transcript-userscript/main/youtube-transcript-button.user.js)**, and confirm. It is also on [Greasy Fork](https://greasyfork.org/en/scripts/611829-youtube-transcript-button), which syncs from this repository, and on [OpenUserJS](https://openuserjs.org/scripts/tubeagentkit/YouTube_Transcript_Button).
3. Open any YouTube video. The button appears in the action row.

## What it does

- Works on watch pages (`youtube.com/watch?v=...`), Shorts (`youtube.com/shorts/...`) and shared live stream links (`youtube.com/live/...`, since 1.0.1).
- Follows YouTube's in-page navigation: the link always points at the video you are on, and the button is removed on pages without a video.
- The transcript opens in English when the video has it, otherwise in the language the video has.

## Privacy

The script reads the video ID from the page address and builds a link. It makes no network requests of its own, stores nothing and uses no special permissions (`@grant none`). The transcript site only sees the video ID when you click the button.

## Tested with

- YouTube desktop site in Chrome, December 2026: watch pages, a live stream replay opened from its `/live/` link, Shorts (including scrolling to the next Short), and in-page navigation to other videos, back and home.

YouTube changes its page layout from time to time. If the button stops showing up, please [open an issue](https://github.com/tubeagentkit/youtube-transcript-userscript/issues) with the page address.

## Related

- [Setup guide](https://getyoutubetranscript.com/integrations/tampermonkey) on GetYouTubeTranscript.
- [YouTube Shorts transcript](https://getyoutubetranscript.com/youtube-shorts-transcript): the same result without a userscript, by pasting a Shorts link. Handy on a phone.
- [Search a video's transcript](https://getyoutubetranscript.com/youtube-transcript-search) for a word and jump to the moment it is said.
- [Chrome extension](https://chromewebstore.google.com/detail/youtube-transcript-ai-sum/bbappnicmjmiliipjcmciaffiglmoekd) that shows the transcript and an AI summary inside YouTube.
- [YouTube transcript Chrome extensions compared](https://getyoutubetranscript.com/best/youtube-transcript-chrome-extensions), ours and others, if you would rather install an extension.
- [YouTube MCP server](https://github.com/tubeagentkit/youtube-mcp) for Claude, ChatGPT, Cursor and VS Code.

## License

MIT
