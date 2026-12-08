
import pytest
from pydantic import ValidationError

from schemas import SolarRequest
from services.calculator import calculate_solar
from services.equipment import (
    load_equipment,
    is_inverter_compatible
)
from services.optimization import rank_configurations


def create_request(**changes):
    data = {
        "region": "Львів",
        "monthly_consumption": 500,
        "roof_area": 50,
        "budget": 250000,
        "system_type": "hybrid",
        "autonomy_hours": 8,
        "backup_load": 0.8
    }

    data.update(changes)

    return SolarRequest(**data)


# Тест 1. Коректні вхідні дані
def test_valid_calculation():
    result = calculate_solar(create_request())

    best = result["best_configuration"]

    assert result["configurations_count"] > 0
    assert best["power"] > 0
    assert best["annual_generation"] >= 6000
    assert best["total_cost"] <= 250000
    assert best["used_area"] <= 50


# Тест 2. Від'ємне споживання
def test_invalid_consumption():
    with pytest.raises(ValidationError):
        create_request(monthly_consumption=-100)


# Тест 3. Недостатня площа
def test_insufficient_area():
    with pytest.raises(ValueError):
        calculate_solar(
            create_request(roof_area=10)
        )


# Тест 4. Некоректний PR
def test_invalid_pr():
    with pytest.raises(ValidationError):
        create_request(pr=1.2)


# Тест 5. Мережева СЕС
def test_grid_system():
    result = calculate_solar(
        create_request(
            system_type="grid",
            monthly_consumption=300
        )
    )

    best = result["best_configuration"]

    assert best["battery_capacity"] == 0
    assert best["battery_count"] == 0
    assert best["battery_model"] is None


# Тест 6. Гібридна СЕС
def test_hybrid_system():
    result = calculate_solar(create_request())

    best = result["best_configuration"]

    assert best["battery_capacity"] == 10
    assert best["battery_count"] == 2


# Тест 7. Недостатній бюджет
def test_insufficient_budget():
    with pytest.raises(ValueError):
        calculate_solar(
            create_request(budget=1000)
        )


# Тест 8. Несумісний інвертор
def test_incompatible_inverter():
    equipment = load_equipment()

    panel = equipment["panels"][1]
    inverter = equipment["inverters"][0]

    assert not is_inverter_compatible(
        panel, 20, inverter
    )


# Тест 9. Невідомий регіон
def test_unknown_region():
    with pytest.raises(ValueError):
        calculate_solar(
            create_request(region="Unknown")
        )


# Тест 10. Ранжування конфігурацій
def test_optimization():
    configurations = [
        {
            "annual_generation": 5000,
            "total_cost": 250000,
            "payback_period": 12,
            "used_area": 40
        },
        {
            "annual_generation": 7000,
            "total_cost": 200000,
            "payback_period": 9,
            "used_area": 30
        }
    ]

    result = rank_configurations(configurations)

    assert result[0]["annual_generation"] == 7000
    assert result[0]["score"] == 1.0


# Тест 11. Прогноз місячної генерації
def test_monthly_generation():
    result = calculate_solar(create_request())

    best = result["best_configuration"]

    monthly = best["monthly_generation"]

    assert len(monthly) == 12

    total = sum(
        item["generation"] for item in monthly
    )

    assert total == pytest.approx(
        best["annual_generation"],
        abs=0.1
    )
