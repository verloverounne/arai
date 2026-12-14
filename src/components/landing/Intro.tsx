// Pantalla de bienvenida sobre la niebla.
interface Props {
  fuera: boolean;
  onEntrar(): void;
}

export function Intro({ fuera, onEntrar }: Props) {
  return (
    <section id="intro" className={fuera ? "fuera" : undefined} aria-label="Bienvenida">
      <div className="caja">
        <img src="/assets/arai-logo-vertical-navy.png" alt="ARAI" width={240} height={203} />
        <p>
          Producimos el material audiovisual de los pueblos del Iberá y lo convertimos en
          experiencias para recorrer el territorio.
        </p>
        <button type="button" className="btn" id="entrar" onClick={onEntrar}>
          Andar por las nubes
        </button>
        <small>Funciona mejor con el celular en vertical o con una compu</small>
      </div>
    </section>
  );
}
