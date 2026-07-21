export default function StudyList({ items, handleSelect, selectedId }) {
  return (
    <>
      <h2>학습목록</h2>
      <section>
        {items.map(item => (
          <article
            onClick={() => handleSelect(item.id)}
            key={item.id}
            className={selectedId === item.id ? "active" : ""}
          >
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
            <p>분류: {item.category}</p>
            {selectedId === item.id && <p>선택된 항목입니다.</p>}
          </article>
        ))}
      </section>
    </>
  );
}
