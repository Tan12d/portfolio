# Photos for /photos

Drop photos (jpg, png, webp, avif, tiff) or folders of photos here, then run `npm run photos`.

- **Order:** pages follow names, numbers first: `01-...`, `02-...`, `10-...` (10 comes after 09).
- **A photo** is one page. Its caption (optional) is a text file with the same name: `01-trip.jpg` + `01-trip.txt`.
- **A folder** is one collage page with all its photos, in name order.
  - Page caption: a `.txt` in the folder whose name doesn't match a photo (e.g. `Arcade.txt`).
  - A photo's own label: a `.txt` with the photo's name (case doesn't matter), e.g. `03-Victoria-Memorial.txt`.
  - No folder caption? The folder name without its number is used (e.g. `03-Tour` -> "Tour").
- Only the first line of a `.txt` is used.
- The originals in this folder are git-ignored and never served. The site gets resized WebP copies in
  public/photos/ with all metadata removed (phone photos often contain GPS location).
