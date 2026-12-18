Each project has its own folder here, for example assets/img/portfolio/kachi/:

  1.jpg       hero shot for the case study page (1200x900)
  2-4.jpg     gallery shots for the case study page (1200x750)
  scroll.jpg  a tall full-page screenshot (640px wide). The portfolio card uses it
              and scrolls through it on hover, so visitors get a quick tour of the site.

Reference them from assets/js/projects-data.js, e.g.
  image: "assets/img/portfolio/kachi/scroll.jpg"

Keep images as compressed JPEGs (quality around 70-80) so the site stays light
and well inside the Vercel free-plan bandwidth.
