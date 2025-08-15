-- Створення таблиці
CREATE TABLE heroes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    years TEXT,
    description TEXT
);

-- Додавання даних
INSERT INTO heroes (name, years, description) VALUES
('Михайло Грушевський', '1866–1934', 'Історик, голова Центральної Ради.'),
('Леся Українка', '1871–1913', 'Поетеса, драматург, громадська діячка.');
