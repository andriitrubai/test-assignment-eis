# Schema

`snapshot.yaml` here is applied on every container start (`directus schema apply --yes`). It is
created with `directus schema snapshot` once the content model exists; until then the folder is
empty and the step is skipped.
