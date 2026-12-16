/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_235818130")

  // update collection data
  unmarshal({
    "indexes": [
      "CREATE UNIQUE INDEX `idx_dp15f26ktw` ON `items_location` (\n  `item`,\n  `location`\n)"
    ]
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_235818130")

  // update collection data
  unmarshal({
    "indexes": []
  }, collection)

  return app.save(collection)
})
