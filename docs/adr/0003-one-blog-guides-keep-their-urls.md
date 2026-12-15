# One blog for training and news, and the guides keep their URLs

We wanted a place for feature news and for training articles. A separate news section would have split a small number of articles over two thin lists, so there is one blog at `/blog/` with two categories, "Training" and "New in ENDURE".

The seven guides and seven feature pages belong to the same reading list. We considered moving them to `/blog/<slug>/` with redirects and rejected it: GitHub Pages cannot send a real 301, only a meta refresh, and those pages bring most of the site's search clicks. They keep `/guides/<slug>/` and `/features/<slug>/` and are only listed in the blog overview. New articles go to `/blog/<slug>/`.

## Consequences

Two URL families exist for what a reader sees as one blog. That is deliberate. Only the hub `/guides/` was replaced: it redirects to `/blog/`, because it held nothing but the list.
