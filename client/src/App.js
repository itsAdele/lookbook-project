import React, { useState, useEffect } from 'react';
import axios from 'axios';
import HistorySection from './components/HistorySection';
import ResultCard from './components/ResultCard';
import './App.css';

function App() {
  const [file, setFile] = useState(null);
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  useEffect(() => { fetchHistory(); }, []);

  const fetchHistory = async () => {
    try {
      const response = await axios.get('https://lookbook-project.onrender.com/api/history');
      setHistory(response.data);
    } catch (error) { console.error(error); }
  };

  const handleFileChange = (e) => {
    const reader = new FileReader();
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      reader.onloadend = () => setFile(reader.result);
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleEvaluate = async () => {
    setLoading(true);
    try {
      const response = await axios.post('https://lookbook-project.onrender.com/api/evaluate', {
        brand: brand || "Generico", status, category, image: file
      });
      setResult(response.data);
      fetchHistory();
    } catch (error) { alert("Errore nella valutazione."); }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Eliminare questa valutazione?")) {
      await axios.delete(`https://lookbook-project.onrender.com/api/history/${id}`);
      setHistory(history.filter(item => item._id !== id));
    }
  };

  // --- NUOVA FUNZIONE PER SELEZIONARE DALLO STORICO ---
  const handleSelectHistoryItem = (item) => {
    setResult({
      suggested_price: item.suggested_price,
      price_range: item.price_range,
      motivation: item.motivation,
      selling_tips: item.selling_tips
    });
    setFile(item.image_url);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="App">
      <div className="container">
        <header className="hero">
          <h1>LookBook AI ✨</h1>
          <p className="subtitle">Dai una seconda vita ai tuoi capi dimenticati</p>
        </header>

        <main className="main-content">
          {!result ? (
            <div className="upload-section">
              {file && (
                <div className="preview-container">
                  <img src={file} alt="Preview" className="img-preview-small" />
                  <button className="btn-delete-top" onClick={() => setFile(null)}>×</button>
                </div>
              )}

              <div className="form-group">
                <input className="brand-input" type="text" placeholder="Brand..." value={brand} onChange={(e) => setBrand(e.target.value)} />
                <select className="brand-input" value={category} onChange={(e) => setCategory(e.target.value)}>
                  
                  <option value="Abbigliamento">Abbigliamento</option>
                   <option value="" disabled>Seleziona Categoria</option>
                  <option value="Scarpe">Scarpe</option>
                  <option value="Borse">Borse</option>
                  <option value="Accessori">Accessori</option>
                </select>
                <select className="brand-input" value={status} onChange={(e) => setStatus(e.target.value)}>
                  <option value="" disabled>Seleziona Stato</option>
                  <option value="Nuovo">Nuovo (con cartellino)</option>
                  <option value="Ottimo">Ottimo stato</option>
                  <option value="Buono">Buono</option>
                  <option value="Usato">Usato</option>
                </select>
              </div>

              <label className="custom-file-upload">
                <input type="file" onChange={handleFileChange} />
                {file ? "Foto caricata ✅" : "Scegli foto capo 📸"}
              </label>

              <button className="btn-evaluate" onClick={handleEvaluate} disabled={!file || loading}>
                {loading ? "Analisi in corso..." : "Valuta Capo"}
              </button>
            </div>
          ) : (
            <ResultCard result={result} file={file} onReset={() => setResult(null)} />
          )}

          <HistorySection 
            history={history} 
            onDelete={handleDelete} 
            onSelectItem={handleSelectHistoryItem} 
          />
        </main>
      </div>
    </div>
  );
}

export default App;