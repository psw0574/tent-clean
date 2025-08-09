import React, { useState } from 'react';

const tentData = [
  {
    brand: "코베아",
    models: [
      { name: "네스트", sizes: [{ size: "Small", price: 30000 }, { size: "Medium", price: 40000 }, { size: "Large", price: 50000 }] },
      { name: "고스트", sizes: [{ size: "Small", price: 35000 }, { size: "Medium", price: 45000 }, { size: "Large", price: 55000 }] },
      { name: "미라클", sizes: [{ size: "Small", price: 32000 }, { size: "Medium", price: 42000 }, { size: "Large", price: 52000 }] }
    ]
  },
  {
    brand: "스노우피크",
    models: [
      { name: "랜드브리즈", sizes: [{ size: "Small", price: 38000 }, { size: "Medium", price: 48000 }, { size: "Large", price: 58000 }] },
      { name: "아메니티돔", sizes: [{ size: "Small", price: 34000 }, { size: "Medium", price: 44000 }, { size: "Large", price: 54000 }] }
    ]
  },
  {
    brand: "노스페이스",
    models: [
      { name: "산티아고", sizes: [{ size: "Small", price: 36000 }, { size: "Medium", price: 46000 }, { size: "Large", price: 56000 }] },
      { name: "프리덤", sizes: [{ size: "Small", price: 35000 }, { size: "Medium", price: 45000 }, { size: "Large", price: 55000 }] }
    ]
  },
  {
    brand: "힐레베르그",
    models: [
      { name: "케론", sizes: [{ size: "Small", price: 50000 }, { size: "Medium", price: 60000 }, { size: "Large", price: 70000 }] },
      { name: "나마츠", sizes: [{ size: "Small", price: 52000 }, { size: "Medium", price: 62000 }, { size: "Large", price: 72000 }] }
    ]
  },
  {
    brand: "MSR",
    models: [
      { name: "허바허바", sizes: [{ size: "Small", price: 40000 }, { size: "Medium", price: 50000 }, { size: "Large", price: 60000 }] },
      { name: "엘릭서", sizes: [{ size: "Small", price: 42000 }, { size: "Medium", price: 52000 }, { size: "Large", price: 62000 }] }
    ]
  }
];

export default function App() {
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedModel, setSelectedModel] = useState("");

  const brands = tentData.map(t => t.brand);
  const models = selectedBrand ? tentData.find(t => t.brand === selectedBrand).models : [];

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h1>텐트 세탁 예약</h1>

      <label>브랜드 선택: </label>
      <select value={selectedBrand} onChange={e => { setSelectedBrand(e.target.value); setSelectedModel(""); }}>
        <option value="">-- 브랜드 선택 --</option>
        {brands.map(b => <option key={b} value={b}>{b}</option>)}
      </select>

      {models.length > 0 && (
        <>
          <label style={{ marginLeft: 10 }}>모델 선택: </label>
          <select value={selectedModel} onChange={e => setSelectedModel(e.target.value)}>
            <option value="">-- 모델 선택 --</option>
            {models.map(m => <option key={m.name} value={m.name}>{m.name}</option>)}
          </select>
        </>
      )}

      {selectedModel && (
        <div style={{ marginTop: 20 }}>
          <h3>가격 정보</h3>
          {models.find(m => m.name === selectedModel).sizes.map(s => (
            <div key={s.size}>{s.size}: {s.price.toLocaleString()}원</div>
          ))}
        </div>
      )}
    </div>
  );
}