import "./formulario-evento.styles.css";
import { Fieldset } from "../Fieldset";
import { Input } from "../Input";
import { Label } from "../Label";
import { Title } from "../Title";
import { Button } from "../Button";
import { Select } from "../Select";

export function FormularioEvento({ temas, aoSubmeter }) {
  function aoFormSubmetido(formData) {
    console.log("criar evento");
    const temaId = Number(formData.get("tema"));
    const evento = {
      titulo: formData.get("titulo"),
      capaImagem: formData.get("capaImagem"),
      data: new Date(formData.get("data")),
      tema: temas.find(item => item.id === temaId),
      // tema: temas.find((item) => item.id == Number(formData.get("tema"))),
    };
    console.log("Tema selecionado:", formData.get("tema"));
    console.log(
      "Tema encontrado:",
      temas.find((t) => t.id == formData.get("tema"))
    );
    aoSubmeter(evento);
  }

  return (
    <form className="event-form" action={aoFormSubmetido}>
      <Title>Preencha para criar um evento:</Title>
      <div className="campos">
        <Fieldset>
          <Label htmlFor="titulo">Qual o nome do evento?</Label>
          <Input
            type="text"
            id="titulo"
            name="titulo"
            placeholder="Summer dev hits"
          />
        </Fieldset>
        <Fieldset>
          <Label htmlFor="capaImagem">Qual o endereço da imagem de capa?</Label>
          <Input
            type="text"
            id="capaImagem"
            name="capaImagem"
            placeholder="http://..."
          />
        </Fieldset>
        <Fieldset>
          <Label htmlFor="data">Data do evento</Label>
          <Input type="date" id="data" name="data" />
        </Fieldset>
        <Fieldset>
          <Label htmlFor="tema">Tema do evento</Label>
          <Select id="tema" name="tema" itens={temas} />
        </Fieldset>
      </div>
      <div className="acoes">
        <Button>Criar evento</Button>
      </div>
    </form>
  );
}
