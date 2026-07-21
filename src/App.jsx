import "./App.css";
import StudyInfo from "./components/StudyInfo";
import StudyList from "./components/StudyList";
import reactData from "./data/data.json";
import { useState } from "react";

function App() {
  const [selectedId, setSelectedId] = useState(null);
  console.log(reactData);
  const m2Content = reactData[0];

  const handleSelect = _id => {
    setSelectedId(_id);
  };
  return (
    <>
      <h1>React Review Mission 7</h1>
      <p>전체 학습 항목수 : {reactData.length}개</p>
      <hr />
      <StudyInfo title={m2Content.title} desc={m2Content.desc} category={m2Content.category} />
      <hr />
      <StudyList items={reactData} handleSelect={handleSelect} selectedId={selectedId} />
    </>
  );
}

export default App;
