# Bea's blog

A collection of thoughts and projects: <https://beavilarimer.github.io/bea-blog/>

Posts are Markdown. A small [Blood](https://blood-lang.org) program (`main.blood`) turns them into plain HTML.

## Write a post

1. Add a file named `posts/2026-12-30-my-post.md`. The name sets the date and the web address.
2. Make the first line the title: `# My post`.
3. Push to `main`. GitHub Actions publishes it.

This repository is public, so anything you push can be read, including drafts.

## Preview

Install Blood 0.0.28, then run:

```sh
blood test
blood run
python3 -m http.server --directory dist
```

Open <http://localhost:8000>.
