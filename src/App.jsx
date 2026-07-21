import "./App.css";
import StudyInfo from "./components/StudyInfo";
import StudyList from "./components/StudyList";
import reactData from "./data/data.json";
import { useState } from "react";

function App() {
  const [selectedId, setSelectedId] = useState(null);
  const [category, setCategory] = useState("all");
  console.log(reactData);
  const m2Content = reactData[0];

  const handleSelect = _id => {
    setSelectedId(_id);
  };
  const filteredData = reactData.filter(item => {
    return category === "all" || category === item.category;
  });
  return (
    <>
      <h1>React Review Mission 7</h1>
      <p>전체 학습 항목수 : {reactData.length}개</p>
      <hr />
      <StudyInfo title={m2Content.title} desc={m2Content.desc} category={m2Content.category} />
      <hr />
      <div className="filters">
        <button
          onClick={() => {
            setCategory("all");
          }}
        >
          all
        </button>
        <button
          onClick={() => {
            setCategory("concept");
          }}
        >
          concept
        </button>
        <button
          onClick={() => {
            setCategory("library");
          }}
        >
          library
        </button>
        <button
          onClick={() => {
            setCategory("hook");
          }}
        >
          hook
        </button>
      </div>
      <hr />
      <StudyList items={filteredData} handleSelect={handleSelect} selectedId={selectedId} />
    </>
  );
}

export default App;
