import { useState } from "react";

const App = () => {

  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [edad, setEdad] = useState("");
  const [factor, setFactor] = useState("");
  const [resultado, setResultado] = useState(null);
  const [estado, setEstado] = useState("");

  const calcular = (e) => {
    e.preventDefault();

    if (!peso || !altura || !edad || !factor) {
      alert("Por favor, complete los campos");
      return;
    }

    const calorias =
      (10 * Number(peso)) +
      (6.25 * Number(altura)) -
      (5 * Number(edad)) +
      (500 * Number(factor));

    let clasificacion;

    if (calorias > 2500)
      clasificacion = "Superávit / Muy Alto";
    else if (calorias >= 2000)
      clasificacion = "Mantenimiento Estándar";
    else
      clasificacion = "Déficit / Bajo";

    setResultado(calorias.toFixed(2));
    setEstado(clasificacion);
  };

  const limpiar = () => {
    setPeso("");
    setAltura("");
    setEdad("");
    setFactor("");
    setResultado(null);
    setEstado("");
  };

  const obtenercolor = () => {
    if (estado === "Superávit / Muy Alto") return "danger";
    if (estado === "Mantenimiento Estándar") return "warning";
    return "secondary";
  };

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-6">

          <div className="card shadow">

            <div className="card-header bg-primary text-white">
              <h3 className="mb-0">Calculadora de Calorías Diarias</h3>
            </div>

            <div className="card-body">

              <form onSubmit={calcular}>

                <div className="mb-3">
                  <label className="form-label">Peso Actual (kg):</label>
                  <input
                    className="form-control"
                    type="number"
                    value={peso}
                    onChange={(e) => setPeso(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Altura (cm):</label>
                  <input
                    className="form-control"
                    type="number"
                    value={altura}
                    onChange={(e) => setAltura(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Edad (años):</label>
                  <input
                    className="form-control"
                    type="number"
                    value={edad}
                    onChange={(e) => setEdad(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Factor de Actividad:</label>
                  <input
                    className="form-control"
                    type="number"
                    step="0.1"
                    value={factor}
                    onChange={(e) => setFactor(e.target.value)}
                  />
                </div>

                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-primary">
                    Calcular
                  </button>

                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={limpiar}
                  >
                    Limpiar
                  </button>
                </div>

              </form>

              {resultado && (
                <div className={`alert alert-${obtenercolor()} my-4`}>

                  <h5>Resultado</h5>

                  <p>
                    <strong>Calorías Diarias:</strong> {resultado}
                  </p>

                  <p>
                    <strong>Estado:</strong> {estado}
                  </p>

                </div>
              )}

            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default App;