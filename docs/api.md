# Activity API notes

- `GET /api/activities/` lists upcoming activities. `GET /api/activities/{id}/` can still retrieve an individual past activity.
- Authenticated organisers can use `GET /api/activities/?mine=true` to manage their own activities, including past ones.
- `GET /api/categories/` returns the public category list.
- A free-only filter matches cost `0.00`; a `null` cost means unspecified and is not treated as free or as within a maximum-cost filter.
- Activity changes require the existing authenticated organiser permissions. Session-authenticated requests remain subject to Django CSRF protection.