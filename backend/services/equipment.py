
import json
from pathlib import Path


DATA_PATH = (
    Path(__file__).resolve().parent.parent
    / "data"
    / "equipment.json"
)


def load_equipment():
    with open(DATA_PATH, encoding="utf-8") as file:
        return json.load(file)


def is_inverter_compatible(panel, count, inverter):
    total_power = panel["power"] * count

    ratio = total_power / inverter["power"]

    if not 1.0 <= ratio <= 1.3:
        return False

    for strings in range(1, inverter["mppt_count"] + 1):

        if count % strings != 0:
            continue

        panels_per_string = count // strings

        voltage = panels_per_string * panel["voltage"]
        max_voltage = panels_per_string * panel["cold_voc"]

        voltage_valid = (
            inverter["mppt_min"]
            <= voltage
            <= inverter["mppt_max"]
        )

        if (
            voltage_valid
            and max_voltage <= inverter["max_voltage"]
            and panel["current"] <= inverter["max_current"]
        ):
            return True

    return False
