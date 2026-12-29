# My website

Plain HTML and one stylesheet. Nothing to install: double-click `index.html` to see the site,
edit a file in any text editor, save, and refresh the browser.

| File | What it is |
| --- | --- |
| `index.html` | Home page |
| `pages/experience.html` | Jobs |
| `pages/education.html` | Schools |
| `pages/projects.html` | Projects |
| `pages/miscellaneous.html` | A list of links to your picture pages, and anything else you like |
| `pages/travel.html`, `pages/fishing.html` | Picture pages, linked from Miscellaneous |
| `style.css` | All colours, sizes and layout. The colours and sizes are at the very top |
| `js/clock.js` | The clock in the title bar. It shows the time on the visitor's own device |
| `js/viewer.js` | Opens a photo large when it is clicked, on the picture pages. New photos work in it automatically |
| `js/projects.js` | Opens a project in a bigger window after a click on "Read more" |
| `images/` | Your pictures, with one folder for each page that has any. `flowers/` holds the grass and flowers at the bottom of every page, and `icons/` the icons for the list on Miscellaneous |
| `files/` | PDFs and other downloads |
| `fonts/` | The pixel font and its licence |
| `favicon.png` | The small icon in the browser tab |

```
index.html
style.css
favicon.png
pages/
    experience.html
    education.html
    projects.html
    miscellaneous.html
    travel.html
    fishing.html
js/
    clock.js
    projects.js
    viewer.js
images/
    home/
    projects/
    travel/
    fishing/
    flowers/
    icons/
files/
fonts/
```

The rules:

- `index.html` stays at the top, because GitHub Pages looks for it there. Every other page goes in `pages/`.
- A page's pictures go in the folder in `images/` with the same name (`home` for `index.html`).
  If a page gets its first picture, make a folder for it.
- Files in `pages/` start with `../` when they point to something outside that folder, such as
  `../images/travel/paris-2025.jpg` or `../style.css`. It means "go up one folder". `index.html` doesn't need it.
  Pages in `pages/` link to each other by name alone, such as `travel.html`.

Anything in `[square brackets]` is a placeholder to replace.

## Common changes

**Add your own photo to the home page.** Put it in `images/home/`, then change `images/home/me.png` in `index.html`
to its file name.

**Add a job or school.** In that page, copy a whole `<section class="entry"> ... </section>` block,
paste it above the others, and change the text.

**Add a project.** In `pages/projects.html`, copy a whole `<section class="card"> ... </section>` block, paste it above the others,
and change the name, the picture, the dates, the description and the link. Put pictures in `images/projects/`.
If a project has no picture, use one of the icons in `images/icons/` instead, as the second and third cards do. Keep `class="icon"` on those.
You can also leave out the picture, the dates or the link by deleting its line.
The longer text goes inside `<details> ... </details>` and shows after a click on "Read more". It can have paragraphs, lists and pictures.
If a project doesn't need it, delete that whole block.

**Add a photo.**
1. Resize it to about 2000 pixels wide so the page stays fast.
2. Remove its location data if you don't want to share where it was taken. Phones often save it inside the file.
3. Put it in that page's folder, such as `images/travel/`. Use a simple name such as `paris-2025.jpg`. Capital letters count online. iPhone `.heic` files need to be saved as `.jpg`.
4. In the picture page it belongs to, such as `pages/travel.html`, copy a whole `<figure> ... </figure>` block and change the file name (it appears twice), the description and the caption.

**Add a PDF or another download.**
1. Put it in `files/`. Use a simple name without spaces, such as `resume.pdf`. Capital letters count online.
2. Link to it from a page in `pages/` with `<a href="../files/resume.pdf">My resume (PDF)</a>`.
   In `index.html`, leave out the `../`: `<a href="files/resume.pdf">My resume (PDF)</a>`.

Everything in this folder is public once the site is online, so check a PDF for your address or phone number first.

**Add a picture page.**
1. In `pages/`, copy `travel.html` and rename the copy, for example `food.html`.
2. Make a folder for its pictures, for example `images/food/`.
3. In the copy, change the `<h1>` title and the photos.
4. Add it to the list in Miscellaneous, as described next.

**Add something to Miscellaneous.** In `pages/miscellaneous.html`, copy a whole `<li> ... </li>` block and change the icon, the link, the name and the description. It can link to a page, a file or another website. The number of items at the bottom counts itself.

**Pick an icon.** They are all in `images/icons/`. Write the file name in the `<img>` line, such as `../images/icons/camera.png`.

| ![](images/icons/book.png) `book.png` | ![](images/icons/camera.png) `camera.png` | ![](images/icons/cat.png) `cat.png` | ![](images/icons/coffee.png) `coffee.png` | ![](images/icons/computer.png) `computer.png` | ![](images/icons/cooking.png) `cooking.png` |
| --- | --- | --- | --- | --- | --- |
| ![](images/icons/film.png) `film.png` | ![](images/icons/fish.png) `fish.png` | ![](images/icons/flower.png) `flower.png` | ![](images/icons/folder.png) `folder.png` | ![](images/icons/game.png) `game.png` | ![](images/icons/heart.png) `heart.png` |
| ![](images/icons/mail.png) `mail.png` | ![](images/icons/map.png) `map.png` | ![](images/icons/music.png) `music.png` | ![](images/icons/page.png) `page.png` | ![](images/icons/paint.png) `paint.png` | ![](images/icons/pdf.png) `pdf.png` |
| ![](images/icons/pencil.png) `pencil.png` | ![](images/icons/photo.png) `photo.png` | ![](images/icons/plane.png) `plane.png` | ![](images/icons/plant.png) `plant.png` | ![](images/icons/star.png) `star.png` | ![](images/icons/website.png) `website.png` |

To add your own, put a 28 by 28 pixel `.png` in that folder. In a pixel drawing program, draw it at 14 by 14 and save it at 200% to match the others.

**Change the colours.** Each page has one line at the top of `style.css`: `--background` is the bright colour
around the page (the lighter stripes and the very pale page are made from it), and `--title` is the darker one used for titles, links, list flowers, picture frames and the menu. Keep `--title` dark enough for white text to show on it.

**Make the page paler or stronger.** Change `7%` in the `--paper` line in `style.css`. `0%` is plain white.

**Change the flowers.** They are the two `images/flowers/` lines under `main` in `style.css`. To remove them, delete those two lines
and change `152px` and `136px` to `48px` and `32px`.

**Change the clock.** It shows 24-hour time. For 12-hour time, change `en-GB` to `en-US` in `js/clock.js`. To remove it, delete
`<span id="clock"></span>` and the `<script ...></script>` line from every page.

**Change the size of the page.** The page grows and shrinks with the window. The sizes are under `SIZES` near the top of `style.css`.

**Add a page to the menu.** Copy a page in `pages/`, then change the word in `<body class="...">` and what is inside `<main>`.
Add a colour line with that same word in `style.css`, such as `.travel { --background: #ffb08a; --title: #a8401a; }`.
Then add its link to the `<nav>` menu on *every* page: `travel.html` in the files in `pages/`, and `pages/travel.html` in `index.html`. Put `aria-current="page"` only on the page's own link.

## About the font

- Normal text is 20px and page titles are 34px. The letters are drawn for those exact sizes, so other sizes look blurry.
- There are three files: `times-pixel.woff2` for normal text, `times-pixel-bold.woff2` for bold and `times-pixel-title.woff2` for page titles.
  For bold words, use `<b>like this</b>`.
- It has all the French letters (é, ç, œ, « » and the rest), in capitals too.
- It is the pixel Times that Adobe and Digital made for 1980s computer screens, converted to a web font.
  You don't need to credit it on the site. Just keep `times-pixel-license.txt` in the `fonts/` folder next to it.

## Put it online with GitHub Pages

1. On GitHub, create a **public** repository named `YOUR-USERNAME.github.io` (all lowercase).
2. Upload everything in this folder, including the folders, so that `index.html` is at the top level.
3. In the repository, go to **Settings > Pages**. Under **Source** choose **Deploy from a branch**, then pick `main` and `/ (root)` and save.
4. The site appears at `https://YOUR-USERNAME.github.io`. It can take up to 10 minutes.

After that, every change you commit is published automatically.
