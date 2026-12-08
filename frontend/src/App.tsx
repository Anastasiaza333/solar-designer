
import { useState } from "react";
import axios from "axios";

import CalculatorForm from "./components/CalculatorForm";
import Results from "./components/Results";

import { calculateSolar } from "./services/api";

import type {
  SolarRequest,
  SolarResponse
} from "./types";

import "./App.css";

function App() {
  const [result, setResult] =
    useState<SolarResponse | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCalculate = async (
    data: SolarRequest
  ) => {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await calculateSolar(data);
      setResult(response);

    } catch (err) {
      if (axios.isAxiosError(err)) {
        const detail = err.response?.data?.detail;

        setError(
          typeof detail === "string"
            ? detail
            : err.response?.status === 422
              ? "Перевірте введені параметри"
              : "Не вдалося виконати розрахунок. Перевірте Backend."
        );
      } else {
        setError("Виникла невідома помилка");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <header className="header">
        <div className="brand">
          <span className="logo">☀</span>
          Solar Designer
        </div>

        <span className="header-label">
          САПР домашніх СЕС
        </span>
      </header>

      <main className="container">

        <section className="hero">
          <span className="eyebrow">
            ВІДНОВЛЮВАНА ЕНЕРГЕТИКА
          </span>

          <h1>
            Спроєктуйте власну сонячну електростанцію
          </h1>

          <p>
            Автоматизований підбір обладнання,
            прогнозування генерації та оцінювання
            економічної ефективності.
          </p>
        </section>

        <CalculatorForm
          onCalculate={handleCalculate}
          loading={loading}
        />

        {error && (
          <div className="error" role="alert">
            {error}
          </div>
        )}

        {result && <Results result={result} />}

      </main>

      <footer>
        Solar Designer © 2026 —
        навчальний проєкт.
        Розрахунки мають орієнтовний характер,
        дані обладнання та інсоляції умовні.
      </footer>
    </>
  );
}

export default App;
