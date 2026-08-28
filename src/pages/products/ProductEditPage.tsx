import { useParams } from 'react-router-dom'
import ProductFormPage from './ProductFormPage'

function ProductEditPage() {
  const { productId } = useParams()

  return <ProductFormPage key={productId ?? 'missing-product'} mode="edit" />
}

export default ProductEditPage
