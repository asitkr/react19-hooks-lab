import { useState, useMemo, useCallback } from "react";

const items = ["React", "Angular", "Vue", "NextJS", "Node"];

export default function SearchList() {

  const [search, setSearch] = useState("");

  const handleChange = useCallback((e) => {
    setSearch(e.target.value);
  }, []);

  const filtered = useMemo(() => {
    return items.filter(i =>
      i.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className="p-4 border rounded">

      <h2 className="text-xl font-bold">useMemo + useCallback</h2>

      <input
        className="border p-2"
        placeholder="Search"
        value={search}
        onChange={handleChange}
      />

      <ul>
        {filtered.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>

    </div>
  );
}