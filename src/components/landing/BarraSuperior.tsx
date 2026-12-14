// Barra superior: la marca y los botones de lista y contacto.
interface Props {
  onMarca(): void;
  onLista(): void;
  onContacto(): void;
}

export function BarraSuperior({
  onMarca,
  onLista,
  onContacto,
}: Props) {
  return (
    <>
      <a
        id="marca"
        href="#"
        aria-label="ARAI, inicio"
        onClick={(e) => {
          e.preventDefault();
          onMarca();
        }}
      >
        <img src="/assets/arai-logo-horizontal-blanco.png" alt="ARAI" width={1400} height={384} />
      </a>
      <div id="acciones">
        <button type="button" className="btn" id="b-lista" onClick={onLista}>
          <span className="l">Ver como </span>lista
        </button>
        <button type="button" className="btn primario" id="b-contacto" onClick={onContacto}>
          Contacto
        </button>
      </div>
    </>
  );
}
