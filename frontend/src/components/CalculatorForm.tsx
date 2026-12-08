
import { useState } from "react";
import type { FormEvent } from "react";
import type { SolarRequest } from "../types";

interface Props {
  onCalculate: (data: SolarRequest) => void;
  loading: boolean;
}

const initialData: SolarRequest = {
  region: "Львів",
  monthly_consumption: 500,
  roof_area: 50,
  budget: 250000,
  tilt_angle: 35,
  azimuth: 0,
  system_type: "hybrid",
  autonomy_hours: 8,
  backup_load: 0.8,
  electricity_tariff: 4.32,
  self_consumption_ratio: 0.8,
  pr: 0.8
};

export default function CalculatorForm({
  onCalculate,
  loading
}: Props) {
  const [form, setForm] = useState(initialData);

  const update = <K extends keyof SolarRequest,>(
    key: K,
    value: SolarRequest[K]
  ) => {
    setForm(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onCalculate(form);
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Параметри електростанції</h2>

      <p className="muted">
        Введіть характеристики домогосподарства
      </p>

      <div className="form-grid">

        <label>
          Регіон встановлення
          <select
            value={form.region}
            onChange={e =>
              update("region", e.target.value)
            }
          >
            {[
              "Львів", "Київ", "Одеса",
              "Харків", "Дніпро"
            ].map(city => (
              <option key={city}>{city}</option>
            ))}
          </select>
        </label>

        <label>
          Тип електростанції
          <select
            value={form.system_type}
            onChange={e =>
              update(
                "system_type",
                e.target.value as "grid" | "hybrid"
              )
            }
          >
            <option value="grid">Мережева</option>
            <option value="hybrid">Гібридна</option>
          </select>
        </label>

        <label>
          Місячне споживання, кВт·год
          <input
            type="number"
            min="1"
            required
            value={form.monthly_consumption}
            onChange={e =>
              update(
                "monthly_consumption",
                Number(e.target.value)
              )
            }
          />
        </label>

        <label>
          Площа даху, м²
          <input
            type="number"
            min="1"
            required
            value={form.roof_area}
            onChange={e =>
              update("roof_area", Number(e.target.value))
            }
          />
        </label>

        <label>
          Бюджет, грн
          <input
            type="number"
            min="1"
            required
            value={form.budget}
            onChange={e =>
              update("budget", Number(e.target.value))
            }
          />
        </label>

        <label>
          Тариф, грн/кВт·год
          <input
            type="number"
            step="0.01"
            min="0.01"
            required
            value={form.electricity_tariff}
            onChange={e =>
              update(
                "electricity_tariff",
                Number(e.target.value)
              )
            }
          />
        </label>

        <label>
          Коефіцієнт продуктивності PR
          <input
            type="number"
            step="0.05"
            min="0.05"
            max="1"
            required
            value={form.pr}
            onChange={e =>
              update("pr", Number(e.target.value))
            }
          />
        </label>

        <label>
          Частка власного споживання
          <input
            type="number"
            step="0.05"
            min="0.05"
            max="1"
            required
            value={form.self_consumption_ratio}
            onChange={e =>
              update(
                "self_consumption_ratio",
                Number(e.target.value)
              )
            }
          />
        </label>

        {form.system_type === "hybrid" && (
          <>
            <label>
              Автономна робота, год
              <input
                type="number"
                min="0.1"
                step="0.1"
                required
                value={form.autonomy_hours}
                onChange={e =>
                  update(
                    "autonomy_hours",
                    Number(e.target.value)
                  )
                }
              />
            </label>

            <label>
              Резервне навантаження, кВт
              <input
                type="number"
                step="0.1"
                min="0.1"
                required
                value={form.backup_load}
                onChange={e =>
                  update(
                    "backup_load",
                    Number(e.target.value)
                  )
                }
              />
            </label>
          </>
        )}

      </div>

      <button
        type="submit"
        className="primary-button"
        disabled={loading}
      >
        {loading
          ? "Виконується розрахунок..."
          : "Розрахувати конфігурацію СЕС"}
      </button>
    </form>
  );
}
