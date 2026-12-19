import db from '../db.json'
import Product from './Product'
import ProductForm from './ProductForm'
import { useState } from 'react'

export default function ProductList() {
  const [produkty, setProdukty] = useState(db.produkty);
  const [pokazFormularz, setPokazFormularz] = useState(false);

  const handleAddProduct = (newProduct: any) => {
    setProdukty([...produkty, newProduct]);
    setPokazFormularz(false);
  }
  return (
    <div>
      <h1 className="text-3xl font-bold">Spiżarnia domowa</h1>
      {produkty.map((produkt) => (
        <Product
          key={produkt.id}
          produkt={produkt}
          czyDoKupienia={produkt.ilosc === 0}
        />
      ))}
      <div className="mt-4">
      <button
        className="bg-green-500 hover:bg-green-700 text-white py-1 px-2 font-bold rounded"
        onClick={() => setPokazFormularz(!pokazFormularz)}
      >
        {pokazFormularz ? 'Anuluj' : 'Dodaj produkt'}
      </button>
      {pokazFormularz ? (
        <ProductForm onAddProduct={handleAddProduct} />
      ) : ""}
      </div>
    </div>
  )
}


