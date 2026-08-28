import {
  Button,
  Group,
  NumberInput,
  Paper,
  Select,
  SimpleGrid,
  Stack,
  Textarea,
  TextInput,
  Title,
} from '@mantine/core'
import { useState, type FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  createProductId,
  findProductById,
  loadProducts,
  saveProducts,
  type Product,
  type ProductStatus,
} from '../../data/products'

type ProductFormValues = {
  name: string
  category: string
  price: number | ''
  stock: number | ''
  sku: string
  status: ProductStatus
  imageUrl: string
  description: string
}

const defaultValues: ProductFormValues = {
  name: '',
  category: '',
  price: '',
  stock: '',
  sku: '',
  status: 'Draft',
  imageUrl: '',
  description: '',
}

type ProductFormPageProps = {
  mode: 'create' | 'edit'
}

function toFormValues(product: Product): ProductFormValues {
  return {
    name: product.name,
    category: product.category,
    price: product.price,
    stock: product.stock,
    sku: product.sku,
    status: product.status,
    imageUrl: product.imageUrl,
    description: product.description,
  }
}

function ProductFormPage({ mode }: ProductFormPageProps) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { productId } = useParams()
  const currentProduct = mode === 'edit' && productId ? findProductById(productId) : undefined
  const [values, setValues] = useState<ProductFormValues>(() =>
    mode === 'edit' && currentProduct ? toFormValues(currentProduct) : defaultValues,
  )

  const handleChange = <K extends keyof ProductFormValues>(key: K, nextValue: ProductFormValues[K]) => {
    setValues((current) => ({ ...current, [key]: nextValue }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const products = loadProducts()

    if (mode === 'create') {
      const newProduct: Product = {
        id: createProductId(),
        name: values.name.trim(),
        category: values.category.trim(),
        price: Number(values.price),
        stock: Number(values.stock),
        sku: values.sku.trim(),
        status: values.status,
        imageUrl: values.imageUrl.trim(),
        description: values.description.trim(),
        updatedAt: new Date().toISOString(),
      }

      saveProducts([newProduct, ...products])
      navigate('/products')
      return
    }

    const updatedProducts = products.map((product) =>
      product.id === productId
        ? {
            ...product,
            name: values.name.trim(),
            category: values.category.trim(),
            price: Number(values.price),
            stock: Number(values.stock),
            sku: values.sku.trim(),
            status: values.status,
            imageUrl: values.imageUrl.trim(),
            description: values.description.trim(),
            updatedAt: new Date().toISOString(),
          }
        : product,
    )

    saveProducts(updatedProducts)
    navigate('/products')
  }

  const missingProduct = mode === 'edit' && !currentProduct

  if (missingProduct) {
    return (
      <Paper className="page-surface product-form" radius="24" p="xl">
        <Stack gap="md">
          <Title order={2} className="page-heading">
            {t('productNotFoundTitle')}
          </Title>
          <Button variant="light" onClick={() => navigate('/products')}>
            {t('backToProducts')}
          </Button>
        </Stack>
      </Paper>
    )
  }

  return (
    <Paper className="page-surface product-form" radius="24" p="xl">
      <Stack gap="xl">
        <div>
          <Title order={2} className="page-heading">
            {mode === 'create' ? t('createProductTitle') : t('editProductTitle')}
          </Title>
        </div>

        <form onSubmit={handleSubmit}>
          <Stack gap="lg">
            <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg">
              <TextInput
                label={t('productNameLabel')}
                value={values.name}
                onChange={(event) => handleChange('name', event.currentTarget.value)}
                required
              />
              <TextInput
                label={t('productSkuLabel')}
                value={values.sku}
                onChange={(event) => handleChange('sku', event.currentTarget.value)}
                required
              />
              <TextInput
                label={t('productCategoryLabel')}
                value={values.category}
                onChange={(event) => handleChange('category', event.currentTarget.value)}
                required
              />
              <Select
                label={t('productStatusLabel')}
                data={[
                  { value: 'Published', label: t('productStatusPublished') },
                  { value: 'Draft', label: t('productStatusDraft') },
                  { value: 'Archived', label: t('productStatusArchived') },
                ]}
                value={values.status}
                onChange={(value) => handleChange('status', (value as ProductStatus) ?? 'Draft')}
                required
              />
              <NumberInput
                label={t('productPriceLabel')}
                value={values.price}
                onChange={(value) => handleChange('price', value ?? '')}
                min={0}
                decimalScale={2}
                fixedDecimalScale
                required
              />
              <NumberInput
                label={t('productStockLabel')}
                value={values.stock}
                onChange={(value) => handleChange('stock', value ?? '')}
                min={0}
                step={1}
                required
              />
              <TextInput
                label={t('productImageLabel')}
                value={values.imageUrl}
                onChange={(event) => handleChange('imageUrl', event.currentTarget.value)}
                placeholder="https://"
                required
              />
            </SimpleGrid>

            <Textarea
              label={t('productDescriptionLabel')}
              value={values.description}
              onChange={(event) => handleChange('description', event.currentTarget.value)}
              minRows={4}
              required
            />

            <Group justify="flex-end">
              <Button type="button" variant="default" onClick={() => navigate('/products')}>
                {t('cancel')}
              </Button>
              <Button type="submit">
                {mode === 'create' ? t('createProductAction') : t('updateProductAction')}
              </Button>
            </Group>
          </Stack>
        </form>
      </Stack>
    </Paper>
  )
}

export default ProductFormPage
