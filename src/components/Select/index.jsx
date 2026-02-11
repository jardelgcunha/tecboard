import "./select.styles.css";

export function Select({ itens, ...rest }) {
  return (
    <select {...rest} className="select" defaultValue="">
      <option value="" disabled>
        Selecione uma opção
      </option>
      {itens.map((item) => (
        <option key={item.id} value={item.id}>
          {item.nome}
        </option>
      ))}
    </select>
  );
}
