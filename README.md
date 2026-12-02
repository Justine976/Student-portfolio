# Frame Notes — Student Portfolio

**Frame Notes** is a personal creative archive for **CS Elective 2: Graphics and Visual Computing 2 (Computer Animation)**. It is designed to feel like a visual notebook: simple typography, clear labels, thin rules, and enough space for the artwork to be the main focus.

The project uses plain HTML, CSS, and JavaScript. It does not need Python, Node.js, a local server, a framework, a database, a login, or a paid service.

The archive currently includes Justine's animation exercises, character model sheet, golf sequence, and bouncing-ball animation.

## 1. Open the website

1. Download and extract the ZIP file.
2. Open the `creative-student-portfolio` folder.
3. Double-click `index.html`.
4. The portfolio opens in your browser.

No terminal commands or server are needed. The site uses regular JavaScript files and relative media paths. It does not use `fetch()` or JavaScript modules to load its content.

## 2. Website sections

The top navigation is intentionally short. The page copy is concise, section titles are prominent, and work listings avoid repeating project descriptions:

- **Home** — a minimal landing page with a featured animation and a small project credit line.
- **Archive** — works and studies. The archive has text navigation for class activities, assignments, animation studies, and media.
- **About** — student introduction, interests, tools, and goals.

Each work, activity, assignment, or media item can open a detail view when clicked.

## 3. Edit your profile

Open `js/data.js` in VS Code or Notepad. At the top, update the `profile` object:

- `displayName`: your preferred display name.
- `promptBy`: optional name shown after “prompt by” on the homepage. Leave it as an empty string to keep the line blank.
- `course`: your course, year, and section.
- `subject`: the subject title.
- `introduction`: a short introduction.
- `interests`: your creative interests.
- `tools`: software and tools you are learning.
- `goals`: your learning goals.

Use your real details. Do not leave example information in your final portfolio.

## 4. Add a work, activity, assignment, or animation

All entries are inside the `entries` array in `js/data.js`.

1. Open `js/data.js`.
2. Find the `entries` array.
3. Copy one existing entry object, including its opening and closing braces.
4. Paste it inside the array. Add a comma between objects.
5. Change the `id`, title, type, category, date, description, and other details.
6. Save the file and refresh `index.html` in your browser.

Example entry:

```js
{
  id: "poster-exercise-01",
  title: "Poster Design Exercise",
  type: "work", // work, activity, assignment, animation
  category: "Graphic Design",
  date: "2026-12-02",
  description: "A short description of what I created.",
  tools: ["Canva", "Photopea"],
  featured: true,
  media: [
    {
      type: "image", // image or video
      src: "assets/media/poster-exercise-01.png",
      alt: "A short description of the poster",
      caption: "Final poster design"
    }
  ],
  reflection: "What I learned while making this work."
}
```

Every entry needs a unique `id`. Use `YYYY-MM-DD` for dates. For assignments, you may also add `objective`, `dueDate`, and `status` (`Not Started`, `In Progress`, or `Completed`). For animation work, add a technique such as `Storyboarding`, `Keyframing`, or `Squash and Stretch`.

Set `featured: true` on a work entry to make it eligible for the homepage feature area.

## 5. Add pictures, GIFs, and videos

1. Put your files inside `assets/media/`.
2. Use short filenames without spaces, such as `poster-exercise-01.png` or `walk-cycle.mp4`.
3. Add the relative path in the entry's `media` array.
4. Save `js/data.js` and refresh the website.

Image example:

```js
{
  type: "image",
  src: "assets/media/my-drawing.png",
  alt: "A pencil drawing of a character",
  caption: "Character drawing exercise"
}
```

Video example:

```js
{
  type: "video",
  src: "assets/media/walk-cycle.mp4",
  alt: "A short character walk-cycle animation",
  caption: "Walk-cycle exercise"
}
```

Supported formats include JPG/JPEG, PNG, WEBP, GIF, MP4, and WEBM, subject to browser support. Archive video previews and detail-page videos autoplay muted and loop; detail-page videos also include playback controls. Large video files may take longer to load, so compress them before adding them.

## 6. Publish with GitHub Pages

1. Create a GitHub repository for the portfolio.
2. Upload the contents of the `creative-student-portfolio` folder. Keep `index.html` at the repository root.
3. Open **Settings → Pages** in the repository.
4. Under the build and deployment settings, choose **Deploy from a branch**.
5. Select the `main` branch and the `/(root)` folder, then save.
6. Open the website address shown in the Pages settings after publishing.
7. When you update content or add media, commit and push the changed files.

The local copy still opens by double-clicking `index.html`. GitHub Pages hosts the same static files online.

## 7. Project structure

```text
creative-student-portfolio/
├── index.html             Main page; double-click to open
├── README.md              This guide
├── css/
│   └── style.css          Colors, typography, layout, and responsive styles
├── js/
│   ├── data.js            Your profile and portfolio entries
│   └── app.js             Navigation, rendering, filters, and media preview
└── assets/
    ├── logo.svg
    └── media/             Put your own images, GIFs, and videos here
```

## 8. Design and responsive behavior

The visual direction mixes a quiet study archive with a lightly “vibecoded” personal-project feel. The homepage is intentionally sparse: one oversized headline, one short subject line, one archive link, one unframed artwork preview, and a tiny prompt / ChatGPT credit. The credit is editable through `profile.promptBy` in `js/data.js`. There are no hero panels, framed artwork containers, gradients, glass effects, glowing borders, or decorative animations. The archive pages keep the practical search and collection controls, while long descriptions stay inside individual project pages. Artwork takes priority over interface decoration.

The layout adapts to wide desktop, laptop, tablet, phone, and short landscape viewports. It uses responsive large type, a changing column count, compact mobile navigation, and controls that can wrap instead of forcing horizontal scrolling. Body copy and project titles use larger sizes for easier reading, while only small index labels remain compact.

Design principles used:

- **Hierarchy:** clear difference between page titles, section titles, labels, and descriptions.
- **Alignment:** shared page edges and consistent grid alignment.
- **Proximity:** titles, dates, categories, and descriptions stay together.
- **Repetition:** a small set of shared type, spacing, link, and divider styles.
- **Contrast:** readable text and clear active navigation states.
- **Balance:** varied but controlled text and image proportions.
- **Whitespace:** space separates sections without creating unnecessary empty panels.
- **Accessibility:** semantic page structure, keyboard focus, skip navigation, useful image descriptions, and reduced-motion support.

## 9. Included features

- Minimal landing page with a featured artwork and editable prompt credit.
- Works, class activities, assignments, animation studies, media gallery, and About sections.
- Search, category filtering, and sorting in supported collections.
- Project detail views with description, media, tools, and reflections.
- Image preview and video playback controls.
- Responsive navigation and layouts.
- Empty states when a collection has no content.
- No external JavaScript libraries, build tools, backend, database, or paid service.

## 10. Important notes

- There is **no upload dashboard**. Add entries by editing `js/data.js` and place the media in `assets/media/`.
- Changes are stored in your project files. Refresh the page after editing.
- File paths must match the exact folder and filename, including uppercase and lowercase letters.
- Some browsers may handle local video files differently. Test your media in the browser you plan to use for presenting.

## 11. Before submission

- [ ] Review profile details and project descriptions.
- [ ] Check that each entry has the right title and category.
- [ ] Check all image and video paths.
- [ ] Review titles, dates, descriptions, assignment status, and reflections.
- [ ] Test search, filters, sorting, detail pages, image preview, and video playback.
- [ ] Open `index.html` directly without a server.
- [ ] Check the layout on desktop, laptop, tablet portrait/landscape, and phone.
- [ ] Check the published website if you use GitHub Pages.
