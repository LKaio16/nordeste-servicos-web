export function capitalizeFirst(text) {
  if (typeof text !== 'string') return text;
  const trimmed = text.trimStart();
  if (!trimmed) return text;
  return trimmed.charAt(0).toLocaleUpperCase('pt-BR') + trimmed.slice(1);
}

const normalizar = (text) =>
  String(text ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

// filterOption para <Select> de clientes: busca por nome ou CPF/CNPJ (com ou sem pontuação)
export function filtrarCliente(clientes) {
  return (input, option) => {
    const cliente = clientes.find((c) => c.id === option?.value);
    if (!cliente) return false;
    const nome = cliente.nomeCompleto || cliente.nome || `Cliente #${cliente.id}`;
    if (normalizar(nome).includes(normalizar(input))) return true;
    if (!/^(?=.*\d)[\d./\-\s]+$/.test(input)) return false;
    return String(cliente.cpfCnpj ?? '').replace(/\D/g, '').includes(input.replace(/\D/g, ''));
  };
}
