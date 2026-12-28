---
version: '2027-01'
date: 2026-12-28
type: breaking
title: Metafields and metaobjects replace customer properties
action: Use metafieldsSet instead of customerPropertiesSet, and read metafields instead of properties on a customer. Your keys and values stay the same.
---

A customer has `metafields`, each with the metaobject it links to. You can define them, send them with
`customersUpsert` and `conversationsUpsert`, and send metaobjects with `metaobjectsUpsert`.
`customerPropertiesSet` and `Customer.properties` are gone.
