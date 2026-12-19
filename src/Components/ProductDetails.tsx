import { useState } from 'react'
import db from '../db.json'


export default function ProductDetails({ produktId }: { produktId: number }) {
  const produkt = db.produkty.find((p) => p.id === produktId);
  const [currproduct, setCurrproduct] = useState(produkt);
if (!currproduct) {
    return <p>Nieznany produkt</p>;
  }
  const handleNazwaChange = (e:any) => {
    setCurrproduct({ ...currproduct, nazwa: e.target.value });
  };
  const handleIloscChange = (e:any) => {
    setCurrproduct({ ...currproduct, ilosc: Number(e.target.value) });
  };
  const handleMiaraChange = (e:any) => {
    setCurrproduct({ ...currproduct, miara: e.target.value });
  };
  const handleKategoriaChange = (e:any) => {
    setCurrproduct({ ...currproduct, kategoriaId: Number(e.target.value) });
  };
  const handleDataWaznosciChange = (e:any) => {
    setCurrproduct({ ...currproduct, dataWaznosci: e.target.value });
  };
  const handleNotatkaChange = (e:any) => {
    setCurrproduct({ ...currproduct, notatka: e.target.value });
  };

  const handleSubmit =(e:any) => {
    e.preventDefault();
    console.log(currproduct); // pozniej zmienic na zadanie put do json
  };

  return (
    <div>
      <h1 className="text-3xl font-bold">Szczegóły produktu</h1>
        {currproduct ? (
          <form onSubmit={handleSubmit}>
            <div>
              <label className="block text-gray-700 text-sm font-bold">
                Nazwa:
              </label>
              <input
                className="shadow appearance-none border rounded py-1 px-2 text-gray-700"
                id="nazwa"
                name="nazwa"
                value={currproduct.nazwa}
                onChange={handleNazwaChange}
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
                value={currproduct.ilosc}
                onChange={handleIloscChange}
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
                value={currproduct.miara}
                onChange={handleMiaraChange}
              />
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-bold">
                Kategoria:
              </label>
              <select
            name="kategoriaId"
            value={currproduct.kategoriaId}
            onChange={handleKategoriaChange}
            className="border p-2 w-full rounded"
          >
            {db.kategorie.map((kat) => (
              <option key={kat.id}>
                {kat.nazwa}
              </option>
            ))}
          </select>
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2">
                Data ważności:
              </label>
              <input
                className="shadow appearance-none border rounded py-1 px-2 text-gray-700"
                id="dataWaznosci"
                name="dataWaznosci"
                type="date"
                value={currproduct.dataWaznosci}
                onChange={handleDataWaznosciChange}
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
                value={currproduct.notatka}
                onChange={handleNotatkaChange}
              />
            </div>

            <button
              className="bg-green-500 hover:bg-green-700 text-white font-bold py-1 px-2 rounded"
              type="submit"
            >
              Zapisz zmiany
            </button>
          </form>
        ) : (
          <p>Produkt nie znaleziony</p>
        )}
    </div>
  );
}