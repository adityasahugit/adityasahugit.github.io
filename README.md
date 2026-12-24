# Aditya Sahu

Personal portfolio for [adityasahugit.github.io](https://adityasahugit.github.io/). The site is static and uses no build step. Most images load directly from their publishers.

## Local preview

Open `index.html` directly or serve this directory with `py -m http.server 4387 --bind 127.0.0.1`. Open [the local preview](http://127.0.0.1:4387/).

## Maintaining the portfolio

- In `index.html`, add new technical articles at the top of `#articles`. Keep the publisher, date, title, canonical URL and authorship credit consistent with the original publication. Include the new link in the structured list in the head.
- Use `nv`, `hf` or `sy` as the publisher value. The article count is computed automatically. Filter-specific links use `?publisher=huggingface#writing`, `?publisher=nvidia#writing` or `?publisher=synaptics#writing`.
- The education and publication section links to the chapter preview on Google Books (page 673), the Crossmark DOI record, a downloadable citation in `assets/Emoticon.bib`, the related Emoticon repository, ORCID and Scopus. Keep the print year and first online date distinct.
- Each card in `#project-list` has a single GitHub repository link. Keep the project count and structured list in sync. Tutorials belong in `#tutorials`. The default view shows all projects. Use `data-category` for the project source and `data-topics` for space-separated topics. For example, `?projects=physical-ai#projects` shows physical AI work and `?projects=synaptics#projects` opens the Synaptics view.
- Styles are in `style.css` and `mediaqueries.css`. Navigation, project filters and publication filters are in `script.js`. Articles and project links remain available without JavaScript.
- The About section uses the public portrait from [Aditya Sahu’s NVIDIA Technical Blog author page](https://developer.nvidia.com/blog/author/adsahu/). The homepage uses a web-sized version of the supplied photo in `assets/aditya-hero.jpg`. The social preview remains text-only. Article images correspond to the linked NVIDIA, Synaptics and Hugging Face posts and remain subject to their respective rights. The image used on the Microduck card illustrates simulation.
- Inter and Space Grotesk are served locally with their licenses in `assets/`. Brand icons load from [Simple Icons](https://simpleicons.org/) and jsDelivr and identify their respective sites. All trademarks belong to their owners.

Canonical links and social metadata target the existing GitHub Pages domain. Local previewing does not update the published site.

## Documented work

The talks feature uses [NVIDIA’s public series artwork](https://forums.developer.nvidia.com/t/make-it-think-nvidia-jetson-ai-lab-livestream-series/376967).

The video cards use the original YouTube thumbnails from the publishers. Keep the NVIDIA links at the timestamps for Aditya’s appearances.

- [NVIDIA Developer · Jetson Holiday Stream](https://www.youtube.com/watch?v=2AssDCQ_128&t=2910s)
- [NVIDIA Omniverse · Robotics Office Hours](https://www.youtube.com/watch?v=ARoK73JT8-M&t=1720s)
- [STATE16 webinar](https://www.youtube.com/watch?v=Udx5JeVEVlU)

Blog covers, the author portrait, series artwork and video thumbnails use HTTPS links to public publisher assets. Check that each image loads from GitHub Pages when changing a URL. Keep the homepage photo, site icon and social sharing image local.

Keep personal contact information and private correspondence outside this folder.

## Conferences and education

Keep session roles and dates consistent with event programs and on-demand listings. Update the conference list in the page metadata with each new entry. Use the separate community section for panels, webinars and livestreams. The degree names follow the [public ORCID record](https://orcid.org/0000-0003-4467-486X).
