import {useState} from "react";
import "./App.css"
function App() {
    const [income, setIncome] = useState("");
    const [spendingScore, setSpendingScore] = useState("");
    const [result, setResult] = useState(null);

  const handlePredict = async () => {
    const data = {
      income: Number(income),
      spending_score: Number(spendingScore)
    };


    const response = await fetch("http://127.0.0.1:8000/predict", {
      method: "POST",
      headers: {
        "Content-type": "application/json"
      },
      body: JSON.stringify(data),

    });


    const resultData = await response.json()
    console.log(resultData)
    setResult(resultData)
  };

  return (
    <div className="container">
      <div className="card">
        <h1>MALL CUSTOMER CLUSTER APP</h1>
        <p className="app-desc">Simple Machine Learning System that identifies the customers cluster.</p>
      


        <div className="input-form">
          <label>Annual Income:</label>
          <input
            type="number"
            min = "0"
            value={income}
            onChange={(e) => setIncome(e.target.value)}
          />
        </div>

        <div className="input-form">
          <label>Spending Score (1-100):</label>
          <input
            type="number"
            min="1"
            max="100"
            value={spendingScore}
            onChange={(e) => setSpendingScore(e.target.value)}
          />
        </div>
        
        <button className="cluster-btn" onClick={handlePredict}>Classify</button>

        {result && (
          <div className="result-card">
            <p>Customer Cluster: {result.cluster}</p>
            <p>Segment: {result.segment}</p>
            <p>Description: {result.description}</p>
          </div>
        )}


        <div className="footer">
          <h5>This Project is authored by John Mark Corpuz.</h5>
          <p>Follow me on Linkedin</p>
          <p>Linkedin Profile: <a href="https://www.linkedin.com/in/john-mark-corpuz-517bb128a/" target="_blank">John Mark Corpuz</a></p>
        </div>
      </div>
    </div>
  )



};

export default App;



