
def normalize(value, minimum, maximum, maximize=True):
    if maximum == minimum:
        return 1.0

    if maximize:
        return (value - minimum) / (maximum - minimum)

    return (maximum - value) / (maximum - minimum)


def rank_configurations(configurations):
    if not configurations:
        return []

    criteria = [
        ("annual_generation", 0.4, True),
        ("total_cost", 0.3, False),
        ("payback_period", 0.2, False),
        ("used_area", 0.1, False)
    ]

    for config in configurations:
        score = 0

        for field, weight, maximize in criteria:
            values = [
                item[field] for item in configurations
            ]

            score += weight * normalize(
                config[field],
                min(values),
                max(values),
                maximize
            )

        config["score"] = round(score, 4)

    return sorted(
        configurations,
        key=lambda item: item["score"],
        reverse=True
    )
