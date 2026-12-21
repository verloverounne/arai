// Pantalla de bienvenida sobre la niebla. El logo de ARAI es el que hace entrar al cielo.
interface Props {
  fuera: boolean;
  onEntrar(): void;
}

export function Intro({ fuera, onEntrar }: Props) {
  return (
    <section id="intro" className={fuera ? "fuera" : undefined} aria-label="Bienvenida">
      <div className="caja">
        <button type="button" id="entrar" onClick={onEntrar}>
          <img src="/assets/arai-logo-vertical-navy.png" alt="ARAI" width={240} height={203} />
          {/* Solo se ve al pasar el cursor o enfocar el logo. */}
          <span className="enlace rotulo">SUMERGIRSE EN LAS NUBES</span>
        </button>
        <p>
          Producimos el material audiovisual de los pueblos del Iberá y lo convertimos en
          experiencias para recorrer el territorio.
        </p>
        <small>Funciona mejor con el celular en vertical o con una compu</small>
      </div>
    </section>
  );
}
