import {useLoaderData} from '@shopify/hydrogen';
import {Image, Money} from '@shopify/hydrogen'; // [cite: 257, 258]

export async function loader({params, context}) {
  const {handle} = params; // Extrai o handle da URL [cite: 260]
  const {storefront} = context;
  const {product} = await storefront.query(PRODUCT_QUERY, {
    variables: {handle}, // [cite: 264, 265]
  });

  if (!product) {
    throw new Response('Product not found', {status: 404}); // [cite: 273]
  }
  return {product}; // [cite: 274]
}

export default function Product() {
  const {product} = useLoaderData();
  return (
    <div className="product-page">
      <Image data={product.featuredImage} />
      <h1>{product.title}</h1>
      <Money data={product.variants.nodes[0].price} />
      
      {/* Descrição HTML vinda do Shopify Admin */}
      <div dangerouslySetInnerHTML={{__html: product.descriptionHtml}} /> 

      {product.techStack && (
        <span className="badge">{product.techStack.value}</span>
      )}
    </div>
  );
}

const PRODUCT_QUERY = `#graphql
  query Product($handle: String!) {
    product(handle: $handle) {
      id
      title
      handle
      descriptionHtml
      featuredImage { url altText width height }
      variants(first: 10) {
        nodes {
          id
          title
          price { amount currencyCode }
          compareAtPrice { amount currencyCode }
        }
      }
      techStack: metafield(namespace: "custom", key: "tech_stack") { value }
      highlightBadge: metafield(namespace: "custom", key: "highlight_badge") { value }
    }
  }
`; // [cite: 293, 298, 307, 309, 315, 318]