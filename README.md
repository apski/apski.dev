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
    draft: true   # optional: visible in `npm run dev`, left out of the live site
    ---

This repo is public, so a pushed `draft: true` post is still readable on GitHub. The `drafts/` folder is gitignored: keep private notes there.

## Media

- **Images:** use `.mdx`, put the image next to the post and write `![alt](./photo.jpg)`. The build converts it to AVIF.
- **Video:** don't commit it. Upload it and use `<video src="https://media.apski.dev/clip.mp4" controls preload="metadata" playsinline></video>`.

## Add a project

Add a file to `src/content/projects/`.

## Contribute

Spotted a mistake? Use "Suggest an edit on GitHub" under any post, or open a pull request.
