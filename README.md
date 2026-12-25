# apski.dev

Source for [apski.dev](https://apski.dev). Built with Astro.

    npm install
    npm run dev

Needs Node 22.23.4 or newer (`nvm use`).

## Write a post

Add `src/content/blog/my-post.md`. The filename becomes the URL.

    ---
    title: My post
    description: One sentence, shown in lists and search results.
    date: 2026-12-25
    cover: ../../images/photo.jpg   # optional: full-width photo behind the title
    draft: true   # optional: visible in `npm run dev`, left out of the live site
    ---

This repo is public, so a pushed `draft: true` post is still readable on GitHub. The `drafts/` folder is gitignored: keep private notes there.

## Media

- **Images:** use `.mdx`, put the image next to the post and write `![alt](./photo.jpg)`. The build converts it to AVIF.
- **Video:** don't commit it. Upload it and use `<video src="https://media.apski.dev/clip.mp4" controls preload="metadata" playsinline></video>`.

## Add a project

Add a file to `src/content/projects/`. Set `image` to give it a full-screen photo.

## Credits

Photos and video are from NASA: Seoul (iss062e082060), sunrise over Southeast Asia (iss071e604388), western Europe at night (time-lapse, ISS, 14 April 2012) and the Moon from Artemis II (art002e009283). The typeface is D-DIN by Datto, under the SIL Open Font License.

## For LLMs

`/llms.txt`, the `.md` copy of each post, structured data and the full-text RSS feed are generated at build. Nothing to maintain.

## Contribute

Spotted a mistake? Use "Suggest an edit on GitHub" under any post, or open a pull request.
