---
title: "Editing this site with Outstatic"
status: "published"
author:
  name: "Riley Brooks"
  picture: "/images/avatar-riley-brooks.svg"
slug: "editing-this-site-with-outstatic"
description: "Which Markdown files feed which part of this landing page, and how to connect the repository to the Outstatic dashboard."
coverImage: "/images/cover-outstatic.jpg"
tags:
  - label: "Outstatic"
    value: "outstatic"
  - label: "Guides"
    value: "guides"
publishedAt: "2026-10-20T15:00:00.000Z"
---

Outstatic is a Git-based CMS. Content is Markdown saved in your GitHub repository, with no database. The hosted dashboard at [outstatic.com](https://outstatic.com) edits Markdown in any GitHub repository, and this site, built from the Outstatic SaaS landing page template, is one of them.

Most of what you read here comes from Markdown files in `outstatic/content/`. This post explains which files feed which parts of the site, and how to connect the repository to the dashboard.

## What lives where

The site has four collections. Each one is a folder of `.md` files with a `schema.json` that describes its custom fields:

| Collection | Folder | Where it appears |
| --- | --- | --- |
| Features | `outstatic/content/features` | The features grid on the home page and the sections on [/features/](/features/) |
| Changelog | `outstatic/content/changelog` | [/changelog/](/changelog/), a page per entry, the RSS feed and the latest three updates on the home page |
| FAQ | `outstatic/content/faq` | The home page FAQ, and the [pricing page](/pricing/) for questions marked "Show on pricing page" |
| Posts | `outstatic/content/posts` | [/blog/](/blog/) and a page per post, like this one |

Custom fields shape the layout. A feature's `icon` and `order` decide how its card looks and where it goes. A changelog entry's `version` and `tags` (New, Improved, Fixed) become the badges next to it. An FAQ's `showOnPricing` decides whether it also appears on the pricing page.

Everything else, like the product name, navigation, calls to action and pricing plans, lives in one file, `src/config/site.ts`, because it changes rarely and fits naturally in code.

## Connecting the repository

Once your copy of the template is on GitHub:

1. Sign in at [outstatic.com](https://outstatic.com) and select a workspace.
2. Click **New Project** and choose **Connect a repository**.
3. Select the GitHub account and the repository. The project initially uses the repository's default branch.
4. If the site lives in a folder of a monorepo, set that folder.
5. Create the project, then open it to manage your content.

The collections, their fields and the sample documents are already in the repository, ready to edit.

## From the dashboard to the live site

Outstatic saves your documents as Markdown files in your GitHub repository, so every save creates a commit. If your host builds the site from the repository, each commit starts a new build, and the pages, sitemap and RSS feed are generated again from the files.

Drafts stay private. A document whose status is `draft` stays in the repository but is left out of every page, the sitemap and the feed until you publish it. The template ships with one draft changelog entry to show this.

Outstatic also keeps an index of your documents in `outstatic/content/metadata.json`. The site doesn't read it, but if you add files outside the dashboard, you can refresh it with **Rebuild metadata** in the dashboard or with `npm run metadata` locally.

## Prefer to run the dashboard yourself?

You can also self-host the Outstatic dashboard inside a Next.js app, with sign-in through a GitHub OAuth app. See [Setting up GitHub authentication](https://outstatic.com/docs/access-integration/setting-up-github-authentication) in the [Outstatic docs](https://outstatic.com/docs). This template doesn't include it: it's made to be edited from the hosted dashboard and deployed as static files.