import { useEffect, useMemo, useState } from 'react'
import './App.css'

const resolveProductsEndpoint = () => {
  const configured =
    import.meta.env.VITE_PRODUCTS_API_URL ||
    import.meta.env.VITE_API_BASE_URL ||
    'http://localhost:8080'

  if (configured.endsWith('/api/products')) {
    return configured
  }

  return `${configured.replace(/\/$/, '')}/api/products`
}

const PRODUCTS_ENDPOINT = resolveProductsEndpoint()

const initialForm = {
  name: '',
  description: '',
  price: '',
  stockQuantity: '',
}

const toNumber = (value) => Number.parseFloat(value)
const toInteger = (value) => Number.parseInt(value, 10)

function App() {
  const [products, setProducts] = useState([])
  const [formData, setFormData] = useState(initialForm)
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [editingId, setEditingId] = useState(null)

  const fetchProducts = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch(PRODUCTS_ENDPOINT)
      if (!response.ok) {
        throw new Error(`Unable to fetch products (${response.status})`)
      }

      const data = await response.json()
      setProducts(Array.isArray(data) ? data : [])
    } catch (err) {
      setError(err.message || 'Something went wrong while loading products.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  const filteredProducts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    if (!term) {
      return products
    }

    return products.filter((product) => {
      const name = product.name?.toLowerCase() || ''
      const description = product.description?.toLowerCase() || ''
      return name.includes(term) || description.includes(term)
    })
  }, [products, searchTerm])

  const inventorySummary = useMemo(() => {
    const totalProducts = products.length
    const totalUnits = products.reduce((acc, product) => acc + (product.stockQuantity || 0), 0)
    const totalValue = products.reduce(
      (acc, product) => acc + (Number(product.price) || 0) * (product.stockQuantity || 0),
      0,
    )

    return { totalProducts, totalUnits, totalValue }
  }, [products])

  const resetForm = () => {
    setFormData(initialForm)
    setEditingId(null)
  }

  const handleInputChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const validateForm = () => {
    const name = formData.name.trim()
    const price = toNumber(formData.price)
    const stockQuantity = toInteger(formData.stockQuantity)

    if (!name) {
      return 'Product name is required.'
    }
    if (!Number.isFinite(price) || price < 0) {
      return 'Price must be a valid number (0 or more).'
    }
    if (!Number.isInteger(stockQuantity) || stockQuantity < 0) {
      return 'Stock quantity must be a whole number (0 or more).'
    }

    return ''
  }

  const buildPayload = () => ({
    name: formData.name.trim(),
    description: formData.description.trim(),
    price: toNumber(formData.price),
    stockQuantity: toInteger(formData.stockQuantity),
  })

  const handleSubmit = async (event) => {
    event.preventDefault()
    const validationError = validateForm()

    if (validationError) {
      setError(validationError)
      return
    }

    setIsSubmitting(true)
    setError('')

    const isEdit = editingId !== null
    const url = isEdit ? `${PRODUCTS_ENDPOINT}/${editingId}` : PRODUCTS_ENDPOINT
    const method = isEdit ? 'PUT' : 'POST'

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildPayload()),
      })

      if (!response.ok) {
        throw new Error(`Unable to ${isEdit ? 'update' : 'create'} product (${response.status})`)
      }

      await fetchProducts()
      resetForm()
    } catch (err) {
      setError(err.message || 'Something went wrong while saving the product.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleEdit = (product) => {
    setEditingId(product.id)
    setFormData({
      name: product.name || '',
      description: product.description || '',
      price: product.price?.toString() || '',
      stockQuantity: product.stockQuantity?.toString() || '',
    })
  }

  const handleDelete = async (id) => {
    const confirmed = window.confirm('Delete this product?')
    if (!confirmed) {
      return
    }

    setError('')
    try {
      const response = await fetch(`${PRODUCTS_ENDPOINT}/${id}`, { method: 'DELETE' })
      if (!response.ok) {
        throw new Error(`Unable to delete product (${response.status})`)
      }

      if (editingId === id) {
        resetForm()
      }
      await fetchProducts()
    } catch (err) {
      setError(err.message || 'Something went wrong while deleting the product.')
    }
  }

  const formatPrice = (value) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 2,
    }).format(Number(value) || 0)

  const stockClass = (quantity) => {
    if (quantity <= 0) return 'stock-badge out'
    if (quantity < 10) return 'stock-badge low'
    return 'stock-badge in'
  }

  return (
    <div className="app-shell">
      <header className="hero">
        <p className="hero-kicker">Inventory Console</p>
        <h1>Product Management</h1>
        <p className="hero-subtitle">Create, update, search, and manage product inventory in one place.</p>
      </header>

      <section className="stats-grid">
        <article className="stat-card">
          <p>Total Products</p>
          <h2>{inventorySummary.totalProducts}</h2>
        </article>
        <article className="stat-card">
          <p>Total Units In Stock</p>
          <h2>{inventorySummary.totalUnits}</h2>
        </article>
        <article className="stat-card">
          <p>Estimated Inventory Value</p>
          <h2>{formatPrice(inventorySummary.totalValue)}</h2>
        </article>
      </section>

      <section className="control-panel">
        <form className="product-form" onSubmit={handleSubmit}>
          <h3>{editingId ? 'Edit Product' : 'Add New Product'}</h3>

          <label>
            Name
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Wireless Mouse"
              required
            />
          </label>

          <label>
            Description
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={3}
              placeholder="Short product details..."
            />
          </label>

          <div className="form-row">
            <label>
              Price (USD)
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                min="0"
                step="0.01"
                placeholder="99.99"
                required
              />
            </label>
            <label>
              Stock Quantity
              <input
                type="number"
                name="stockQuantity"
                value={formData.stockQuantity}
                onChange={handleInputChange}
                min="0"
                step="1"
                placeholder="24"
                required
              />
            </label>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : editingId ? 'Update Product' : 'Create Product'}
            </button>
            {editingId && (
              <button type="button" className="btn btn-secondary" onClick={resetForm} disabled={isSubmitting}>
                Cancel Edit
              </button>
            )}
          </div>
        </form>

        <div className="products-panel">
          <div className="products-toolbar">
            <input
              type="search"
              placeholder="Search by name or description..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
            <button className="btn btn-secondary" onClick={fetchProducts} disabled={loading}>
              Refresh
            </button>
          </div>

          {error && <p className="status error">{error}</p>}
          {loading && <p className="status">Loading products...</p>}

          {!loading && !error && filteredProducts.length === 0 && (
            <p className="status">No products found. Add one using the form.</p>
          )}

          <div className="product-grid">
            {filteredProducts.map((product, index) => (
              <article key={product.id} className="product-card" style={{ animationDelay: `${index * 60}ms` }}>
                <div className="product-header">
                  <h4>{product.name}</h4>
                  <span className={stockClass(product.stockQuantity)}>{product.stockQuantity} in stock</span>
                </div>
                <p className="product-description">{product.description || 'No description provided.'}</p>
                <p className="product-price">{formatPrice(product.price)}</p>
                <div className="card-actions">
                  <button type="button" className="btn btn-secondary" onClick={() => handleEdit(product)}>
                    Edit
                  </button>
                  <button type="button" className="btn btn-danger" onClick={() => handleDelete(product.id)}>
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default App
