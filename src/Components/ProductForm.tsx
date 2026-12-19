import { useState } from 'react';
import db from '../db.json';
// formularz działa, ale nie zapisuje danych do bazy json, tymczasowo dodaje produkt do listy
export default function ProductForm({ onAddProduct }: { onAddProduct: (produkt: any) => void }) {
  const [nazwa, setNazwa] = useState('');
  const [ilosc, setIlosc] = useState(0);
  const [miara, setMiara] = useState('');
  const [kategoriaId, setKategoriaId] = useState(1);
  const [dataWaznosci, setDataWaznosci] = useState('');
  const [notatka, setNotatka] = useState('');

    const handleNazwaChange = (e: any) => {
      setNazwa(e.target.value);
    };
    const handleIloscChange = (e: any) => {
      setIlosc(Number(e.target.value));
    };
    const handleMiaraChange = (e: any) => {
      setMiara(e.target.value);
    };
    const handleKategoriaIdChange = (e: any) => {
      setKategoriaId(Number(e.target.value));
    };
    const handleDataWaznosciChange = (e: any) => {
      setDataWaznosci(e.target.value);
    };
    const handleNotatkaChange = (e: any) => {
      setNotatka(e.target.value);
    };

    const handleSubmit = (e: any) => {
    e.preventDefault();
    const newProduct = {
        id: db.produkty.length + 1,
        nazwa,
        ilosc: Number(ilosc),
        miara,
        kategoriaId: Number(kategoriaId),
        dataWaznosci,
        czyWTerminie: new Date(dataWaznosci) >= new Date(),
        notatka
    };
    onAddProduct(newProduct);

    setNazwa('');
    setIlosc(0);
    setMiara('');
    setKategoriaId(1);
    setDataWaznosci('');
    setNotatka('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label className="block text-gray-700 text-sm font-bold">
          Nazwa:
        </label>
        <input
          className="shadow appearance-none border rounded py-1 px-2 text-gray-700"
          id="nazwa"
          name="nazwa"
          value={nazwa}
          onChange={handleNazwaChange}
          required
        />
      </div>
      <div>
        <label className="block text-gray-700 text-sm font-bold">
          Ilość:
        </label>
        <input
          className="shadow appearance-none border rounded py-1 px-2 text-gray-700"
          id="ilosc"
          name="ilosc"
          type="number"
          value={ilosc}
          onChange={handleIloscChange}
          required
        />
      </div>
      <div>
        <label className="block text-gray-700 text-sm font-bold">
          Miara:
        </label>
        <input
          className="shadow appearance-none border rounded py-1 px-2 text-gray-700"
          id="miara"
          name="miara"
          value={miara}
          onChange={handleMiaraChange}
          required
        />
      </div>
      <div>
        <label className="block text-gray-700 text-sm font-bold">
          Kategoria:
        </label>
        <select
          name="kategoriaId"
          value={kategoriaId}
          onChange={handleKategoriaIdChange}
          className="border p-2 w-full rounded"
          required
        >
          {db.kategorie.map((kat) => (// value={kat.id} zeby zwracało id kategorii, a nie nazwe
            <option key={kat.id} value={kat.id}> 
              {kat.nazwa}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Data ważności (rok, miesiąc, dzień):
        </label>
        <input
          className="shadow appearance-none border rounded py-1 px-2 text-gray-700"
          id="dataWaznosci"
          name="dataWaznosci"
          type="date"
          value={dataWaznosci}
          onChange={handleDataWaznosciChange}
          required
        />
      </div>
      <div>
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Notatka:
        </label>
        <input
          className="shadow appearance-none border rounded py-1 px-2 text-gray-700"
          id="notatka"
          name="notatka"
          value={notatka}
          onChange={handleNotatkaChange}
        />
      </div>

      <button
        className="bg-green-500 hover:bg-green-700 text-white font-bold py-1 px-2 rounded"
        type="submit"
      >
        Dodaj produkt
      </button>
    </form>
  );
}