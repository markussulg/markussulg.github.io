# Assets guide

## Folders

| Folder | In git | Contents |
|---|---|---|
| `assets/images/` | yes | Web-sized pictures (WebP, ≤ ~300 KB each): project images, favicon, `og-card.jpg` link preview |
| `assets/images/stickers/` | yes | 640×640 sticker photos (WebP) |
| `assets/video/` | yes | Short, muted, compressed clips (MP4, H.264, < ~1 MB if possible) |
| `assets/docs/` | yes | `cv.pdf` |
| `assets/source/` | **no** | Full-size originals: phone photos, HEIC, raw video, GIFs, zips, full-size maps |

Never publish anything from `assets/source/` directly. Make a web copy first.

## Sticker images

`tools/make_stickers.py` rebuilds the edited sticker images from the originals:

```powershell
python tools/make_stickers.py .
```

Needs `pillow` and `pillow-heif`. It draws the AI-teammate robots (Gemini, Claude and
ChatGPT logos), the Unreal/Unity/Godot badges, the data science loop (data → neural
network → accuracy map → me), the thought bubble, and the Digit crop. The logos are
simplified drawings in each brand's colours, not official files.

Plain crops (VR, dog, folk costume, first game event) were made once by hand; redo them
with Pillow (`ImageOps.exif_transpose`, square crop, 640×640, WebP quality ~84).

## Video and GIFs

No system ffmpeg is installed; one ships with the `imageio-ffmpeg` Python package:

```powershell
python -c "import imageio_ffmpeg; print(imageio_ffmpeg.get_ffmpeg_exe())"
```

GIF to MP4: `-movflags +faststart -pix_fmt yuv420p -c:v libx264 -crf 26 -an`.
Frame grab: `-ss 1.5 -i in.mp4 -frames:v 1 out.jpg`.

## Credits and permissions

- Bootstrap Island footage: embedded from the official YouTube channel, credited to Maru VR.
  Don't download or re-host it. Screenshots or clips of their game need Maru VR's permission.
- Art Index screenshot: credited to Kanvas.ai.
- Folklore Tower Defence art: by Markus's teammate (credited on the card).
- Client VR training project: no images until Maru VR approves.
