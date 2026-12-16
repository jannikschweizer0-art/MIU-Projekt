/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_3574688950")

  // update collection data
  unmarshal({
    "name": "items"
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_3574688950")

  // update collection data
  unmarshal({
    "name": "materilien"
  }, collection)

  return app.save(collection)
})
