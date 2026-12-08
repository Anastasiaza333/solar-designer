
import type { SolarResponse } from "../types";
import GenerationChart from "./GenerationChart";

interface Props {
  result: SolarResponse;
}

const format = (value: number) =>
  value.toLocaleString("uk-UA");

export default function Results({ result }: Props) {
  const best = result.best_configuration;

  const metrics = [
    {
      label: "Потужність СЕС",
      value: `${format(best.power)} кВт`
    },
    {
      label: "Сонячні панелі",
      value: `${best.panel_count} шт.`
    },
    {
      label: "Потужність інвертора",
      value: `${best.inverter_power} кВт`
    },
    {
      label: "Ємність акумуляторів",
      value: `${best.battery_capacity} кВт·год`
    },
    {
      label: "Річна генерація",
      value: `${format(best.annual_generation)} кВт·год`
    },
    {
      label: "Зайнята площа",
      value: `${format(best.used_area)} м²`
    },
    {
      label: "Загальна вартість",
      value: `${format(best.total_cost)} грн`
    },
    {
      label: "Річна економія",
      value: `${format(best.annual_savings)} грн`
    },
    {
      label: "Термін окупності",
      value: `${format(best.payback_period)} року`
    }
  ];

  return (
    <div className="results">

      <section className="card">
        <span className="tag">
          Рекомендована конфігурація
        </span>

        <h2>Результати проєктування</h2>

        <p className="muted">
          Знайдено допустимих конфігурацій:
          {" "}{result.configurations_count}
        </p>

        <div className="metrics-grid">
          {metrics.map(metric => (
            <div
              className="metric"
              key={metric.label}
            >
              <span>{metric.label}</span>
              <strong>{metric.value}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <h2>Специфікація обладнання</h2>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Обладнання</th>
                <th>Модель</th>
                <th>Кількість</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Сонячні панелі</td>
                <td>{best.panel_model}</td>
                <td>{best.panel_count}</td>
              </tr>

              <tr>
                <td>Інвертор</td>
                <td>{best.inverter_model}</td>
                <td>1</td>
              </tr>

              {best.battery_model && (
                <tr>
                  <td>Акумулятори</td>
                  <td>{best.battery_model}</td>
                  <td>{best.battery_count}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <GenerationChart
        data={best.monthly_generation}
      />

      <section className="card">
        <h2>Порівняння конфігурацій</h2>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Варіант</th>
                <th>Потужність</th>
                <th>Генерація</th>
                <th>Вартість</th>
                <th>Окупність</th>
                <th>Оцінка</th>
              </tr>
            </thead>

            <tbody>
              {result.alternatives.map((item, index) => (
                <tr
                  key={index}
                  className={index === 0 ? "best-row" : ""}
                >
                  <td>№{index + 1}</td>
                  <td>{item.power} кВт</td>
                  <td>
                    {format(item.annual_generation)} кВт·год
                  </td>
                  <td>{format(item.total_cost)} грн</td>
                  <td>{item.payback_period} р.</td>
                  <td>{item.score.toFixed(3)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

    </div>
  );
}
