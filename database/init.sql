-- Criar a tabela de frases motivacionais
CREATE TABLE IF NOT EXISTS frases (
    id SERIAL PRIMARY KEY,
    texto TEXT NOT NULL,
    autor VARCHAR(100) DEFAULT 'Desconhecido'
);

-- Inserir frases para o teste inicial (Exigência de CRUD/Dados no banco)
INSERT INTO frases (texto, autor) VALUES 
('O sucesso é a soma de pequenos esforços repetidos dia após dia.', 'Robert Collier'),
('A modernização tecnológica é o caminho para a eficiência.', 'Steves Jobs'),
('Não foque no erro, foque na solução em containers.', 'DevOps Team'),
('Sua equipe DimDim está no caminho certo para a nota máxima!', 'FIAP Bot');