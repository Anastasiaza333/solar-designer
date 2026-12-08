
from typing import Literal
from pydantic import BaseModel, Field


class SolarRequest(BaseModel):
    region: str = "Львів"
    monthly_consumption: float = Field(gt=0)
    roof_area: float = Field(gt=0)
    budget: float = Field(gt=0)
    tilt_angle: float = Field(default=35, ge=0, le=90)
    azimuth: float = Field(default=0, ge=-180, le=180)

    system_type: Literal["grid", "hybrid"] = "hybrid"

    autonomy_hours: float = Field(default=8, ge=0)
    backup_load: float = Field(default=0.8, ge=0)

    electricity_tariff: float = Field(default=4.32, gt=0)
    self_consumption_ratio: float = Field(
        default=0.8, gt=0, le=1
    )

    pr: float = Field(default=0.8, gt=0, le=1)
