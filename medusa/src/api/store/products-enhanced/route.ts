import { MedusaRequest, MedusaResponse } from '@medusajs/framework/http'

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const query: any = req.scope.resolve('query')
  
  const locale = (req.query.locale as string) || 'en'
  
  // Récupérer tous les produits
  const { data: products } = await query.graph({
    entity: 'product',
    fields: ['id', 'title', 'description', 'handle', 'thumbnail', 'metadata', 'images.*', 'categories.*', 'variants.*'],
  })
  
  // Enrichir avec les métadonnées
  const enhancedProducts = products.map((product: any) => {
    const metadata = product.metadata || {}
    
    return {
      id: product.id,
      title: metadata[`title_${locale}`] || product.title,
      description: metadata[`description_${locale}`] || product.description,
      handle: product.handle,
      thumbnail: product.thumbnail,
      images: product.images,
      categories: product.categories,
      
      // Métadonnées métier
      commercialization_mode: metadata.commercialization_mode || 'both', // sale_only, rental_only, both
      rental_daily_rate_eur: metadata.rental_daily_rate_eur,
      rental_daily_rate_usd: metadata.rental_daily_rate_usd,
      sale_price_eur: metadata.sale_price_eur,
      sale_price_usd: metadata.sale_price_usd,
      
      // Traductions disponibles
      translations: {
        en: {
          title: metadata.title_en || product.title,
          description: metadata.description_en || product.description
        },
        fr: {
          title: metadata.title_fr || product.title,
          description: metadata.description_fr || product.description
        }
      },
      
      variants: product.variants,
      
      // Flags calculés
      available_for_sale: ['sale_only', 'both'].includes(metadata.commercialization_mode || 'both'),
      available_for_rental: ['rental_only', 'both'].includes(metadata.commercialization_mode || 'both')
    }
  })
  
  res.json({
    products: enhancedProducts,
    count: enhancedProducts.length
  })
}
