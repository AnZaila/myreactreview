import { useMemo, useState } from "react";

const list = Array.from({ length: 1000 }, (_, index) => index + 1);

const FilterBoard = () => {
  const [keyWord, setKeyWord] = useState("");
  const [query, setQuery] = useState("");   // 已提交的搜索词

  const filteredList = useMemo(() => {
    if (!query) return list; // 没搜索词 → 全量
    return list.filter(item => item.toString().includes(query));
  }, [query]);

  return (
    <div className="border border-radius">
      <input
        value={keyWord}
        onChange={e => setKeyWord(e.target.value)}
        placeholder="请输入关键词"
      />
      <button onClick={() => setQuery(keyWord)}>搜索</button>
      <ul>
        {filteredList.map(item => <li className="p-12" key={item}><span className="tag-style border-radius">{item}</span></li>)}
      </ul>
    </div>
  );
};
export default FilterBoard