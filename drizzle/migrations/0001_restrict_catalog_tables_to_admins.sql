DROP POLICY IF EXISTS catalog_read ON public.catalog_products;
DROP POLICY IF EXISTS deleted_read ON public.catalog_deleted;
REVOKE SELECT ON public.catalog_products, public.catalog_deleted FROM anon;

CREATE OR REPLACE FUNCTION public.get_storefront_catalog()
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT jsonb_build_object(
    'products', COALESCE((
      SELECT jsonb_agg(jsonb_build_object(
        'slug', c.slug,
        'payload', COALESCE((
          SELECT jsonb_object_agg(p.key, p.value)
          FROM jsonb_each(c.payload) p
          WHERE p.key = ANY (ARRAY[
            'id', 'name', 'slug', 'sub_title', 'category_slug', 'category_name',
            'picture_url', 'cover_url', 'rating', 'order_count', 'description_public',
            'input_format', 'children', 'categories', 'items', 'faqs', 'footerHtml'
          ])
        ), '{}'::jsonb)
      ) ORDER BY c.slug)
      FROM public.catalog_products c
    ), '[]'::jsonb),
    'deleted', COALESCE((
      SELECT jsonb_agg(jsonb_build_object('slug', d.slug) ORDER BY d.slug)
      FROM public.catalog_deleted d
    ), '[]'::jsonb)
  );
$$;
REVOKE ALL ON FUNCTION public.get_storefront_catalog() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_storefront_catalog() TO anon, authenticated, service_role;
COMMENT ON FUNCTION public.get_storefront_catalog() IS 'Public read-only storefront projection. Returns only display fields and deletion slugs; never editor identities or audit columns. Direct catalog table access remains admin-only.';