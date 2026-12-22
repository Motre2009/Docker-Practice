CREATE TABLE notes (
    id SERIAL PRIMARY KEY,
    text TEXT NOT NULL
);

INSERT INTO notes (text) VALUES ('first record'), ('second record');
