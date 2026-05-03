import { useEffect, useState } from 'react'
import './App.css'

type Country = {
  name: string;
  flag: string;
};

function App() {

  const [data, setData] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://xcountries-backend.labs.crio.do/all")
      .then(res => res.json())
      .then(finalData => {
        setData(finalData);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h1>loading........</h1>;
  }

  return (
    <>
      <input 
        type="text"
        placeholder="Search country..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="container">
        {
          data
            .filter((element) =>
              element.name.toLowerCase().includes(search.toLowerCase())
            )
            .map((element) => (
              <div className="card" key={element.name}>
                <img src={element.flag} alt={element.name} />
                <p>{element.name}</p>
              </div>
            ))
        }
      </div>
    </>
  )
}

export default App