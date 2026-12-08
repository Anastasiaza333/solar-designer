
import math

from schemas import SolarRequest
from services.equipment import (
    load_equipment,
    is_inverter_compatible
)
from services.optimization import rank_configurations


MONTHS = [
    "Січень", "Лютий", "Березень",
    "Квітень", "Травень", "Червень",
    "Липень", "Серпень", "Вересень",
    "Жовтень", "Листопад", "Грудень"
]


def calculate_solar(data: SolarRequest):
    equipment = load_equipment()

    irradiation = equipment["regions"].get(data.region)

    if irradiation is None:
        raise ValueError("Регіон не знайдено")

    annual_consumption = data.monthly_consumption * 12

    required_power = annual_consumption / (
        irradiation * data.pr
    )

    configurations = []

    for panel in equipment["panels"]:

        min_count = math.ceil(
            required_power / panel["power"]
        )

        max_count = math.floor(
            data.roof_area / panel["area"]
        )

        for count in range(min_count, max_count + 1):

            power = count * panel["power"]
            area = count * panel["area"]

            for inverter in equipment["inverters"]:

                if inverter["type"] != data.system_type:
                    continue

                if not is_inverter_compatible(
                    panel, count, inverter
                ):
                    continue

                if data.system_type == "hybrid":
                    batteries = equipment["batteries"]
                else:
                    batteries = [None]

                for battery in batteries:

                    battery_count = 0
                    battery_capacity = 0
                    battery_cost = 0

                    if battery:
                        if (
                            battery["voltage"]
                            != inverter["battery_voltage"]
                        ):
                            continue

                        required_capacity = (
                            data.backup_load
                            * data.autonomy_hours
                            / (
                                battery["dod"]
                                * battery["efficiency"]
                            )
                        )

                        battery_count = max(
                            1,
                            math.ceil(
                                required_capacity
                                / battery["capacity"]
                            )
                        )

                        battery_capacity = (
                            battery_count
                            * battery["capacity"]
                        )

                        battery_cost = (
                            battery_count
                            * battery["price"]
                        )

                    total_cost = (
                        count * panel["price"]
                        + inverter["price"]
                        + battery_cost
                        + equipment["installation_cost"]
                    )

                    if total_cost > data.budget:
                        continue

                    annual_generation = (
                        power * irradiation * data.pr
                    )

                    self_consumption = min(
                        annual_generation
                        * data.self_consumption_ratio,
                        annual_consumption
                    )

                    annual_savings = (
                        self_consumption
                        * data.electricity_tariff
                    )

                    payback = total_cost / annual_savings

                    monthly_generation = []

                    base_irradiation = (
                        equipment["monthly_irradiation"]
                    )

                    for month, value in zip(
                        MONTHS, base_irradiation
                    ):
                        monthly_energy = (
                            annual_generation
                            * value
                            / sum(base_irradiation)
                        )

                        monthly_generation.append({
                            "month": month,
                            "generation": round(
                                monthly_energy, 2
                            ),
                            "consumption": (
                                data.monthly_consumption
                            )
                        })

                    configurations.append({
                        "panel_model": panel["model"],
                        "panel_count": count,
                        "power": round(power, 2),
                        "used_area": round(area, 2),
                        "inverter_model": inverter["model"],
                        "inverter_power": inverter["power"],
                        "battery_model": (
                            battery["model"]
                            if battery else None
                        ),
                        "battery_count": battery_count,
                        "battery_capacity": battery_capacity,
                        "annual_generation": round(
                            annual_generation, 2
                        ),
                        "annual_consumption": annual_consumption,
                        "annual_savings": round(
                            annual_savings, 2
                        ),
                        "total_cost": total_cost,
                        "payback_period": round(payback, 2),
                        "monthly_generation": monthly_generation
                    })

    if not configurations:
        raise ValueError(
            "Не знайдено конфігурацій, "
            "що відповідають заданим обмеженням"
        )

    ranked = rank_configurations(configurations)

    return {
        "required_power": round(required_power, 2),
        "configurations_count": len(ranked),
        "best_configuration": ranked[0],
        "alternatives": ranked[:3]
    }
