
# Solar Designer

Автоматизована система проєктування та
розрахунку параметрів домашніх сонячних
електростанцій.

## Функціональність

- Розрахунок потужності СЕС
- Підбір сонячних панелей та інвертора
- Розрахунок ємності акумуляторів
- Прогнозування генерації електроенергії
- Розрахунок вартості та окупності
- Багатокритеріальна оптимізація

## Технології

- React
- TypeScript
- Python
- FastAPI
- Recharts
- Pytest
- JSON

## Запуск Backend

    cd backend
    python3 -m venv .venv
    source .venv/bin/activate
    pip install -r requirements.txt
    python -m uvicorn main:app --reload

## Запуск Frontend

    cd frontend
    npm install
    npm run dev

## Тестування

    cd backend
    source .venv/bin/activate
    python -m pytest tests/ -v

## Обмеження

Навчальний прототип використовує умовні
характеристики обладнання та кліматичні
показники. Електрична сумісність обладнання
перевіряється за спрощеною моделлю.

## Автор

Заяць Анастасія
КНІТ-12
НУ «Львівська політехніка», 2026
