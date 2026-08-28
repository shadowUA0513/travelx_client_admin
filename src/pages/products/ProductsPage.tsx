import {
  ActionIcon,
  Badge,
  Button,
  Group,
  Modal,
  Paper,
  SimpleGrid,
  Stack,
  Table,
  Text,
  Title,
} from '@mantine/core'
import { IconArrowRight, IconEdit, IconPlus, IconTrash } from '@tabler/icons-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { formatProductDate, loadProducts, saveProducts, type Product } from '../../data/products'
import './products.css'

function ProductsPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [products, setProducts] = useState<Product[]>(() => loadProducts())
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null)

  const stats = useMemo(
    () => ({
      total: products.length,
      published: products.filter((product) => product.status === 'Published').length,
      draft: products.filter((product) => product.status === 'Draft').length,
      archived: products.filter((product) => product.status === 'Archived').length,
    }),
    [products],
  )

  const handleDeleteConfirm = () => {
    if (!deleteTarget) {
      return
    }

    const nextProducts = products.filter((product) => product.id !== deleteTarget.id)
    setProducts(nextProducts)
    saveProducts(nextProducts)
    setDeleteTarget(null)
  }

  return (
    <Stack gap="lg">
      <Paper className="page-surface products-hero" radius="24" p="xl">
        <Group justify="space-between" align="flex-start" wrap="wrap">
          <div>
            <Text className="products-hero__eyebrow">{t('productsEyebrow')}</Text>
            <Title order={2} className="page-heading">
              {t('pageTitles.products')}
            </Title>
            <Text className="page-description">{t('productsIntro')}</Text>
          </div>

          <Button leftSection={<IconPlus size={16} />} component={Link} to="/products/new">
            {t('createProductAction')}
          </Button>
        </Group>
      </Paper>

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="lg">
        <Paper className="page-surface products-stat" radius="20" p="lg">
          <Text className="products-stat__label">{t('productsStatTotal')}</Text>
          <Text className="products-stat__value">{stats.total}</Text>
        </Paper>
        <Paper className="page-surface products-stat" radius="20" p="lg">
          <Text className="products-stat__label">{t('productsStatPublished')}</Text>
          <Text className="products-stat__value">{stats.published}</Text>
        </Paper>
        <Paper className="page-surface products-stat" radius="20" p="lg">
          <Text className="products-stat__label">{t('productsStatDraft')}</Text>
          <Text className="products-stat__value">{stats.draft}</Text>
        </Paper>
        <Paper className="page-surface products-stat" radius="20" p="lg">
          <Text className="products-stat__label">{t('productsStatArchived')}</Text>
          <Text className="products-stat__value">{stats.archived}</Text>
        </Paper>
      </SimpleGrid>

      <Paper className="page-surface products-table" radius="24" p="lg">
        <Table verticalSpacing="md" highlightOnHover>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>{t('productNameLabel')}</Table.Th>
              <Table.Th>{t('productCategoryLabel')}</Table.Th>
              <Table.Th>{t('productPriceLabel')}</Table.Th>
              <Table.Th>{t('productStockLabel')}</Table.Th>
              <Table.Th>{t('productStatusLabel')}</Table.Th>
              <Table.Th>{t('productUpdatedLabel')}</Table.Th>
              <Table.Th>{t('actions')}</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {products.map((product) => (
              <Table.Tr key={product.id}>
                <Table.Td>
                  <Stack gap={4}>
                    <Text fw={600}>{product.name}</Text>
                    <Text className="products-table__sku">{product.sku}</Text>
                  </Stack>
                </Table.Td>
                <Table.Td>{product.category}</Table.Td>
                <Table.Td>${product.price.toFixed(2)}</Table.Td>
                <Table.Td>{product.stock}</Table.Td>
                <Table.Td>
                  <Badge
                    variant="light"
                    color={
                      product.status === 'Published'
                        ? 'green'
                        : product.status === 'Draft'
                          ? 'yellow'
                          : 'gray'
                    }
                  >
                    {t(`productStatus${product.status}`)}
                  </Badge>
                </Table.Td>
                <Table.Td>{formatProductDate(product.updatedAt)}</Table.Td>
                <Table.Td>
                  <Group gap="xs" wrap="nowrap">
                    <Button
                      size="xs"
                      variant="light"
                      leftSection={<IconEdit size={14} />}
                      onClick={() => navigate(`/products/${product.id}/edit`)}
                    >
                      {t('edit')}
                    </Button>
                    <Button
                      size="xs"
                      variant="light"
                      color="red"
                      leftSection={<IconTrash size={14} />}
                      onClick={() => setDeleteTarget(product)}
                    >
                      {t('delete')}
                    </Button>
                    <ActionIcon
                      variant="subtle"
                      color="gray"
                      onClick={() => navigate(`/products/${product.id}/edit`)}
                      aria-label={t('edit')}
                    >
                      <IconArrowRight size={16} />
                    </ActionIcon>
                  </Group>
                </Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </Paper>

      <Modal
        opened={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title={t('deleteProductModalTitle')}
        centered
      >
        <Stack gap="md">
          <Text>{t('deleteProductModalText')}</Text>
          <Group justify="flex-end">
            <Button variant="default" onClick={() => setDeleteTarget(null)}>
              {t('cancel')}
            </Button>
            <Button color="red" onClick={handleDeleteConfirm}>
              {t('delete')}
            </Button>
          </Group>
        </Stack>
      </Modal>
    </Stack>
  )
}

export default ProductsPage
