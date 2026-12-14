// Barra superior: la marca y los botones de giroscopio, lista y contacto.
interface Props {
  giroDisponible: boolean;
  giroActivo: boolean;
  onMarca(): void;
  onGiro(): void;
  onLista(): void;
  onContacto(): void;
}

export function BarraSuperior({
  giroDisponible,
  giroActivo,
  onMarca,
  onGiro,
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
        <img src="/assets/arai-logo-horizontal-blanco.png" alt="ARAI" width={140} height={38} />
      </a>
      <div id="acciones">
        {/* Como en el prototipo: el botón siempre se ve, pero solo responde en celulares con sensor. */}
        <button
          type="button"
          className="btn"
          id="b-giro"
          aria-pressed={giroActivo}
          onClick={giroDisponible ? onGiro : undefined}
        >
          Giroscopio
        </button>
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
