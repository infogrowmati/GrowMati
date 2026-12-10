# Sanity Clean Content Studio

Congratulations, you have now installed the Sanity Content Studio, an open-source real-time content editing environment connected to the Sanity backend.

Now you can do the following things:

- [Read “getting started” in the docs](https://www.sanity.io/docs/introduction/getting-started?utm_source=readme)
- [Join the Sanity community](https://www.sanity.io/community/join?utm_source=readme)
- [Extend and build plugins](https://www.sanity.io/docs/content-studio/extending?utm_source=readme)

## Growমাটি Insights

Run the standalone content editor from the repository root with `npm run studio` (or run `npm run dev` inside this folder). Sign in with the Sanity account that has access to project `zjamasuj`.

Create, edit, publish, unpublish, or delete documents under **Insight article**. Published articles appear in the About page carousel and `/blog`; draft and future-dated articles stay hidden. Each article supports a title, URL slug, short preview, cover image, publication date, rich-text headings and lists, links, and inline images. Site content refreshes within about one minute of publishing.

If the `production` dataset is private, add a read-only `SANITY_API_READ_TOKEN` to the Next.js app's environment. Keep that token server-side and do not add it to `NEXT_PUBLIC_*` variables.
