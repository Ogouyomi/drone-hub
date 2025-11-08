import { CreateInventoryLevelInput, ExecArgs } from "@medusajs/framework/types";
import {
  ContainerRegistrationKeys,
  Modules,
  ProductStatus,
} from "@medusajs/framework/utils";
import {
  createApiKeysWorkflow,
  createInventoryLevelsWorkflow,
  createProductCategoriesWorkflow,
  createProductsWorkflow,
  createRegionsWorkflow,
  createSalesChannelsWorkflow,
  createShippingOptionsWorkflow,
  createShippingProfilesWorkflow,
  createStockLocationsWorkflow,
  createTaxRegionsWorkflow,
  linkSalesChannelsToApiKeyWorkflow,
  linkSalesChannelsToStockLocationWorkflow,
  updateStoresWorkflow,
} from "@medusajs/medusa/core-flows";

export default async function seedDemoData({ container }: ExecArgs) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER);
  const link = container.resolve(ContainerRegistrationKeys.LINK);
  const query = container.resolve(ContainerRegistrationKeys.QUERY);
  const fulfillmentModuleService = container.resolve(Modules.FULFILLMENT);
  const salesChannelModuleService = container.resolve(Modules.SALES_CHANNEL);
  const storeModuleService = container.resolve(Modules.STORE);

  // Countries for France and USA regions
  const franceCountries = ["fr"];
  const usaCountries = ["us"];

  logger.info("Seeding store data...");
  const [store] = await storeModuleService.listStores();
  let defaultSalesChannel = await salesChannelModuleService.listSalesChannels({
    name: "Default Sales Channel",
  });

  if (!defaultSalesChannel.length) {
    // create the default sales channel
    const { result: salesChannelResult } = await createSalesChannelsWorkflow(
      container
    ).run({
      input: {
        salesChannelsData: [
          {
            name: "Default Sales Channel",
          },
        ],
      },
    });
    defaultSalesChannel = salesChannelResult;
  }

  await updateStoresWorkflow(container).run({
    input: {
      selector: { id: store.id },
      update: {
        supported_currencies: [
          {
            currency_code: "eur",
            is_default: true,
          },
          {
            currency_code: "usd",
          },
        ],
        default_sales_channel_id: defaultSalesChannel[0].id,
      },
    },
  });
  logger.info("Seeding region data...");
  const { result: regionResult } = await createRegionsWorkflow(container).run({
    input: {
      regions: [
        {
          name: "France",
          currency_code: "eur",
          countries: franceCountries,
          payment_providers: ["pp_system_default"],
        },
        {
          name: "United States",
          currency_code: "usd",
          countries: usaCountries,
          payment_providers: ["pp_system_default"],
        },
      ],
    },
  });
  const franceRegion = regionResult[0];
  const usaRegion = regionResult[1];
  logger.info("Finished seeding regions.");

  logger.info("Seeding tax regions...");
  await createTaxRegionsWorkflow(container).run({
    input: [...franceCountries, ...usaCountries].map((country_code) => ({
      country_code,
      provider_id: "tp_system"
    })),
  });
  logger.info("Finished seeding tax regions.");

  logger.info("Seeding stock location data...");
  const { result: stockLocationResult } = await createStockLocationsWorkflow(
    container
  ).run({
    input: {
      locations: [
        {
          name: "Drone Hub Warehouse",
          address: {
            city: "Paris",
            country_code: "FR",
            address_1: "",
          },
        },
      ],
    },
  });
  const stockLocation = stockLocationResult[0];

  await updateStoresWorkflow(container).run({
    input: {
      selector: { id: store.id },
      update: {
        default_location_id: stockLocation.id,
      },
    },
  });

  await link.create({
    [Modules.STOCK_LOCATION]: {
      stock_location_id: stockLocation.id,
    },
    [Modules.FULFILLMENT]: {
      fulfillment_provider_id: "manual_manual",
    },
  });

  logger.info("Seeding fulfillment data...");
  const shippingProfiles = await fulfillmentModuleService.listShippingProfiles({
    type: "default"
  })
  let shippingProfile = shippingProfiles.length ? shippingProfiles[0] : null

  if (!shippingProfile) {
    const { result: shippingProfileResult } =
    await createShippingProfilesWorkflow(container).run({
      input: {
        data: [
          {
            name: "Default Shipping Profile",
            type: "default",
          },
        ],
      },
    });
    shippingProfile = shippingProfileResult[0];
  }

  const fulfillmentSet = await fulfillmentModuleService.createFulfillmentSets({
    name: "International Warehouse delivery",
    type: "shipping",
    service_zones: [
      {
        name: "France",
        geo_zones: [
          {
            country_code: "fr",
            type: "country",
          },
        ],
      },
      {
        name: "United States",
        geo_zones: [
          {
            country_code: "us",
            type: "country",
          },
        ],
      },
    ],
  });

  await link.create({
    [Modules.STOCK_LOCATION]: {
      stock_location_id: stockLocation.id,
    },
    [Modules.FULFILLMENT]: {
      fulfillment_set_id: fulfillmentSet.id,
    },
  });

  await createShippingOptionsWorkflow(container).run({
    input: [
      {
        name: "Standard Shipping - France",
        price_type: "flat",
        provider_id: "manual_manual",
        service_zone_id: fulfillmentSet.service_zones[0].id,
        shipping_profile_id: shippingProfile.id,
        type: {
          label: "Standard",
          description: "Ship in 2-3 days.",
          code: "standard",
        },
        prices: [
          {
            currency_code: "eur",
            amount: 1500, // 15 EUR
          },
          {
            region_id: franceRegion.id,
            amount: 1500,
          },
        ],
        rules: [
          {
            attribute: "enabled_in_store",
            value: "true",
            operator: "eq",
          },
          {
            attribute: "is_return",
            value: "false",
            operator: "eq",
          },
        ],
      },
      {
        name: "Express Shipping - France",
        price_type: "flat",
        provider_id: "manual_manual",
        service_zone_id: fulfillmentSet.service_zones[0].id,
        shipping_profile_id: shippingProfile.id,
        type: {
          label: "Express",
          description: "Ship in 24 hours.",
          code: "express",
        },
        prices: [
          {
            currency_code: "eur",
            amount: 2500, // 25 EUR
          },
          {
            region_id: franceRegion.id,
            amount: 2500,
          },
        ],
        rules: [
          {
            attribute: "enabled_in_store",
            value: "true",
            operator: "eq",
          },
          {
            attribute: "is_return",
            value: "false",
            operator: "eq",
          },
        ],
      },
      {
        name: "Standard Shipping - USA",
        price_type: "flat",
        provider_id: "manual_manual",
        service_zone_id: fulfillmentSet.service_zones[1].id,
        shipping_profile_id: shippingProfile.id,
        type: {
          label: "Standard",
          description: "Ship in 2-3 days.",
          code: "standard",
        },
        prices: [
          {
            currency_code: "usd",
            amount: 1500, // 15 USD
          },
          {
            region_id: usaRegion.id,
            amount: 1500,
          },
        ],
        rules: [
          {
            attribute: "enabled_in_store",
            value: "true",
            operator: "eq",
          },
          {
            attribute: "is_return",
            value: "false",
            operator: "eq",
          },
        ],
      },
      {
        name: "Express Shipping - USA",
        price_type: "flat",
        provider_id: "manual_manual",
        service_zone_id: fulfillmentSet.service_zones[1].id,
        shipping_profile_id: shippingProfile.id,
        type: {
          label: "Express",
          description: "Ship in 24 hours.",
          code: "express",
        },
        prices: [
          {
            currency_code: "usd",
            amount: 2500, // 25 USD
          },
          {
            region_id: usaRegion.id,
            amount: 2500,
          },
        ],
        rules: [
          {
            attribute: "enabled_in_store",
            value: "true",
            operator: "eq",
          },
          {
            attribute: "is_return",
            value: "false",
            operator: "eq",
          },
        ],
      },
    ],
  });
  logger.info("Finished seeding fulfillment data.");

  await linkSalesChannelsToStockLocationWorkflow(container).run({
    input: {
      id: stockLocation.id,
      add: [defaultSalesChannel[0].id],
    },
  });
  logger.info("Finished seeding stock location data.");

  logger.info("Seeding publishable API key data...");
  const { result: publishableApiKeyResult } = await createApiKeysWorkflow(
    container
  ).run({
    input: {
      api_keys: [
        {
          title: "Webshop",
          type: "publishable",
          created_by: "",
        },
      ],
    },
  });
  const publishableApiKey = publishableApiKeyResult[0];

  await linkSalesChannelsToApiKeyWorkflow(container).run({
    input: {
      id: publishableApiKey.id,
      add: [defaultSalesChannel[0].id],
    },
  });
  logger.info("Finished seeding publishable API key data.");

  logger.info("Seeding product data...");

  const { result: categoryResult } = await createProductCategoriesWorkflow(
    container
  ).run({
    input: {
      product_categories: [
        {
          name: "Professional Drones",
          is_active: true,
        },
        {
          name: "Consumer Drones",
          is_active: true,
        },
        {
          name: "Racing Drones",
          is_active: true,
        },
        {
          name: "Camera Drones",
          is_active: true,
        },
      ],
    },
  });

  await createProductsWorkflow(container).run({
    input: {
      products: [
        {
          title: "DJI Mavic 3 Pro",
          category_ids: [
            categoryResult.find((cat) => cat.name === "Professional Drones")!.id,
          ],
          description:
            "Professional cinema camera drone with Hasselblad camera and 4/3 CMOS sensor. Perfect for aerial photography and videography.",
          handle: "dji-mavic-3-pro",
          metadata: {
            commercialization_mode: "both",
            sale_price_eur: 219900,
            sale_price_usd: 239900,
            rental_daily_rate_eur: 9900,
            rental_daily_rate_usd: 10900,
            title_en: "DJI Mavic 3 Pro",
            title_fr: "DJI Mavic 3 Pro",
            description_en: "Professional cinema camera drone with Hasselblad camera and 4/3 CMOS sensor. Perfect for aerial photography and videography.",
            description_fr: "Drone caméra cinéma professionnel avec caméra Hasselblad et capteur CMOS 4/3. Parfait pour la photographie et la vidéographie aérienne.",
          },
          weight: 900,
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          images: [
            {
              url: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800",
            },
          ],
          options: [
            {
              title: "Type",
              values: ["Purchase", "Rental"],
            },
          ],
          variants: [
            {
              title: "Purchase",
              sku: "DRONE-MAVIC3-PURCHASE",
              options: {
                Type: "Purchase",
              },
              prices: [
                {
                  amount: 219900, // 2199 EUR
                  currency_code: "eur",
                },
                {
                  amount: 239900, // 2399 USD
                  currency_code: "usd",
                },
              ],
            },
            {
              title: "Rental (per day)",
              sku: "DRONE-MAVIC3-RENTAL",
              options: {
                Type: "Rental",
              },
              prices: [
                {
                  amount: 9900, // 99 EUR per day
                  currency_code: "eur",
                },
                {
                  amount: 10900, // 109 USD per day
                  currency_code: "usd",
                },
              ],
            },
          ],
          sales_channels: [
            {
              id: defaultSalesChannel[0].id,
            },
          ],
        },
        {
          title: "DJI Mini 4 Pro",
          category_ids: [
            categoryResult.find((cat) => cat.name === "Consumer Drones")!.id,
          ],
          description:
            "Lightweight and portable drone perfect for travel and everyday use. Features advanced obstacle avoidance and 4K HDR video.",
          handle: "dji-mini-4-pro",
          metadata: {
            commercialization_mode: "both",
            sale_price_eur: 79900,
            sale_price_usd: 87900,
            rental_daily_rate_eur: 3900,
            rental_daily_rate_usd: 4500,
            title_en: "DJI Mini 4 Pro",
            title_fr: "DJI Mini 4 Pro",
            description_en: "Lightweight and portable drone perfect for travel and everyday use. Features advanced obstacle avoidance and 4K HDR video.",
            description_fr: "Drone léger et portable parfait pour les voyages et l'usage quotidien. Dispose d'un évitement d'obstacles avancé et vidéo 4K HDR.",
          },
          weight: 249,
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          images: [
            {
              url: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=800",
            },
          ],
          options: [
            {
              title: "Type",
              values: ["Purchase", "Rental"],
            },
          ],
          variants: [
            {
              title: "Purchase",
              sku: "DRONE-MINI4-PURCHASE",
              options: {
                Type: "Purchase",
              },
              prices: [
                {
                  amount: 79900, // 799 EUR
                  currency_code: "eur",
                },
                {
                  amount: 87900, // 879 USD
                  currency_code: "usd",
                },
              ],
            },
            {
              title: "Rental (per day)",
              sku: "DRONE-MINI4-RENTAL",
              options: {
                Type: "Rental",
              },
              prices: [
                {
                  amount: 3900, // 39 EUR per day
                  currency_code: "eur",
                },
                {
                  amount: 4500, // 45 USD per day
                  currency_code: "usd",
                },
              ],
            },
          ],
          sales_channels: [
            {
              id: defaultSalesChannel[0].id,
            },
          ],
        },
        {
          title: "DJI FPV Racing Drone",
          category_ids: [
            categoryResult.find((cat) => cat.name === "Racing Drones")!.id,
          ],
          description:
            "Experience high-speed FPV flight with this agile racing drone. Includes immersive goggles and intuitive motion controller.",
          handle: "dji-fpv-racing",
          metadata: {
            commercialization_mode: "both",
            sale_price_eur: 129900,
            sale_price_usd: 139900,
            rental_daily_rate_eur: 5900,
            rental_daily_rate_usd: 6500,
            title_en: "DJI FPV Racing Drone",
            title_fr: "Drone de Course DJI FPV",
            description_en: "Experience high-speed FPV flight with this agile racing drone. Includes immersive goggles and intuitive motion controller.",
            description_fr: "Vivez le vol FPV à haute vitesse avec ce drone de course agile. Comprend des lunettes immersives et un contrôleur de mouvement intuitif.",
          },
          weight: 795,
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          images: [
            {
              url: "https://images.unsplash.com/photo-1579829366248-204fe8413f31?w=800",
            },
          ],
          options: [
            {
              title: "Type",
              values: ["Purchase", "Rental"],
            },
          ],
          variants: [
            {
              title: "Purchase",
              sku: "DRONE-FPV-PURCHASE",
              options: {
                Type: "Purchase",
              },
              prices: [
                {
                  amount: 129900, // 1299 EUR
                  currency_code: "eur",
                },
                {
                  amount: 139900, // 1399 USD
                  currency_code: "usd",
                },
              ],
            },
            {
              title: "Rental (per day)",
              sku: "DRONE-FPV-RENTAL",
              options: {
                Type: "Rental",
              },
              prices: [
                {
                  amount: 5900, // 59 EUR per day
                  currency_code: "eur",
                },
                {
                  amount: 6500, // 65 USD per day
                  currency_code: "usd",
                },
              ],
            },
          ],
          sales_channels: [
            {
              id: defaultSalesChannel[0].id,
            },
          ],
        },
        {
          title: "Autel EVO II Pro",
          category_ids: [
            categoryResult.find((cat) => cat.name === "Camera Drones")!.id,
          ],
          description:
            "Professional aerial camera drone with 6K video capability and 360° obstacle avoidance. Ideal for cinematography.",
          handle: "autel-evo-ii-pro",
          metadata: {
            commercialization_mode: "both",
            sale_price_eur: 169900,
            sale_price_usd: 184900,
            rental_daily_rate_eur: 7900,
            rental_daily_rate_usd: 8500,
            title_en: "Autel EVO II Pro",
            title_fr: "Autel EVO II Pro",
            description_en: "Professional aerial camera drone with 6K video capability and 360° obstacle avoidance. Ideal for cinematography.",
            description_fr: "Drone caméra aérienne professionnel avec capacité vidéo 6K et évitement d'obstacles 360°. Idéal pour la cinématographie.",
          },
          weight: 1127,
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          images: [
            {
              url: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=800",
            },
          ],
          options: [
            {
              title: "Type",
              values: ["Purchase", "Rental"],
            },
          ],
          variants: [
            {
              title: "Purchase",
              sku: "DRONE-EVO2-PURCHASE",
              options: {
                Type: "Purchase",
              },
              prices: [
                {
                  amount: 169900, // 1699 EUR
                  currency_code: "eur",
                },
                {
                  amount: 184900, // 1849 USD
                  currency_code: "usd",
                },
              ],
            },
            {
              title: "Rental (per day)",
              sku: "DRONE-EVO2-RENTAL",
              options: {
                Type: "Rental",
              },
              prices: [
                {
                  amount: 7900, // 79 EUR per day
                  currency_code: "eur",
                },
                {
                  amount: 8500, // 85 USD per day
                  currency_code: "usd",
                },
              ],
            },
          ],
          sales_channels: [
            {
              id: defaultSalesChannel[0].id,
            },
          ],
        },
      ],
    },
  });
  logger.info("Finished seeding product data.");

  logger.info("Seeding inventory levels.");

  const { data: inventoryItems } = await query.graph({
    entity: "inventory_item",
    fields: ["id"],
  });

  const inventoryLevels: CreateInventoryLevelInput[] = [];
  for (const inventoryItem of inventoryItems) {
    const inventoryLevel = {
      location_id: stockLocation.id,
      stocked_quantity: 1000000,
      inventory_item_id: inventoryItem.id,
    };
    inventoryLevels.push(inventoryLevel);
  }

  await createInventoryLevelsWorkflow(container).run({
    input: {
      inventory_levels: inventoryLevels,
    },
  });

  logger.info("Finished seeding inventory levels data.");
}
