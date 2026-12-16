/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_235818130")

  // add field
  collection.fields.addAt(2, new Field({
    "cascadeDelete": false,
    "collectionId": "pbc_517001682",
    "help": "",
    "hidden": false,
    "id": "relation1587448267",
    "maxSelect": 0,
    "minSelect": 0,
    "name": "location",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "relation"
  }))

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_235818130")

  // remove field
  collection.fields.removeById("relation1587448267")

  return app.save(collection)
})
