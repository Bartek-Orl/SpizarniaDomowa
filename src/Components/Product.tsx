

type ProductType = {
  id: number
  nazwa: string
  ilosc: number
  miara: string
  kategoriaId: number
  dataWaznosci: string
  czyWTerminie: boolean
  notatka: string
}

export default function Product({ produkt, czyDoKupienia }: { produkt: ProductType; czyDoKupienia: boolean }) {
  
  return (
    <>
      <h2 className="text-2xl font-bold">{produkt.nazwa}</h2>
      <p>Ilość: {produkt.ilosc} {produkt.miara}
         {czyDoKupienia?
          <span className="text-red-500"> - [Do kupienia]</span>:""
        }
      </p>
      <p>Termin ważności: 
         {produkt.czyWTerminie?
          <span className="text-green-500"> {produkt.dataWaznosci}</span> :<span className="text-red-500"> - [Przeterminowane]</span>
        }
      </p>
      <div>
        <button className="bg-blue-500 hover:bg-blue-700 text-white py-1 px-2 font-bold rounded">
          Szczegóły
        </button>

      </div>
    </>
  )
}


