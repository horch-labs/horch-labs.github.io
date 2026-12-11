# horch-labs — website

A static [Jekyll](https://jekyllrb.com/) site. GitHub Pages builds it on its own: no Node.js, no build step, no CI.
Everything you edit is **Markdown** or **YAML**.

## Publish on GitHub Pages

1. Push to GitHub.
2. Go to **Settings → Pages → Build and deployment → Source: "Deploy from a branch"**, then pick `main` / `/ (root)`.
3. If the repo is **not** named `<user>.github.io`, the site is served at `https://<user>.github.io/<repo>/`.
   In that case set `baseurl: "/<repo>"` in `_config.yml`.

## Where to edit things

| What                         | File(s)                                    |
|------------------------------|--------------------------------------------|
| Site name, contact email     | `_config.yml`                              |
| Header tabs                  | `_data/navigation.yml`                     |
| Home: projects               | `_data/projects.yml`                       |
| Home: team / developers      | `_data/team.yml`                           |
| Resource links (home+footer) | `_data/links.yml`                          |
| Home page text               | `index.html`                               |
| Research publications        | `_data/publications.yml`                   |
| Blog posts & events          | `_posts/YYYY-MM-DD-title.md`               |
| Datasets                     | `_datasets/<slug>.md`                      |
| Styles / colours             | `assets/css/site.css` (tokens at the top) |
| PDFs, images                 | `assets/files/`, `assets/images/`          |

### Add a blog post

Create `_posts/2026-12-24-my-post.md`:

```markdown
---
title: My post
description: One-line summary shown on cards.
category: post            # post | event
author: Developer One
tags: [News]
dataset: ua-speech        # optional: "Request samples" pre-selects this dataset
# events only:
# event_date: 2026-12-30
# location: Kyiv & online
# register_url: https://...
---

Markdown content…
```

Every post gets a **Request samples** button automatically.
Posts dated in the future are hidden until that date.

### Add a dataset

Create `_datasets/my-dataset.md`. The file name becomes the URL (`/datasets/my-dataset/`):

```markdown
---
title: My dataset
summary: Short description for the card.
category: [Text, QA]      # one or more; used for the filter chips (Text, Audio, Image…)
tags: [QA]
size: 10k items
languages: Ukrainian
license: Commercial
order: 7                  # position in the grid
# status: in_progress     # optional badge
---

## Overview
Markdown description shown on the dataset page, next to the request form.
```

### Add a publication

Append to `_data/publications.yml`:

```yaml
- title: "Paper title"
  authors: A. Author, B. Author
  venue: Conference 2027
  year: 2027
  status: published       # or in_progress → "In progress" badge, link optional
  url: https://arxiv.org/abs/...
  pdf: /assets/files/paper.pdf   # optional
  code: https://github.com/...   # optional
  topics: [Benchmarks, LLMs]     # topic filter chips are built from these
```

## Local preview (optional)

```bash
bundle install
bundle exec jekyll serve      # http://localhost:4000
```

Or, without installing Ruby:

```bash
docker run --rm -p 4000:4000 -v "$PWD":/srv/jekyll -w /srv/jekyll ruby:3.3 \
  bash -c "bundle install && bundle exec jekyll serve --host 0.0.0.0"
```
