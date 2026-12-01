import { useEffect, useMemo, useRef } from 'react';
import Chart from 'chart.js/auto';

import { enPruebas } from '../../services/api';

const PALETA = ['#0d6efd', '#198754', '#ffc107', '#dc3545', '#6f42c1', '#0dcaf0', '#fd7e14'];

// Organismo: indicadores del panel administrador.
// Solo se monta desde la vista Admin y únicamente para el rol Administrador.
function AdminCharts({ products }) {
  const barRef = useRef(null);
  const doughnutRef = useRef(null);

  const { barData, barOptions, doughnutData, doughnutOptions } = useMemo(() => {
    const labels = products.map((product) => product.nombre);
    const stock = products.map((product) => Number(product.stock) || 0);
    const criticos = products.map(
      (product) => Number(product.stock) <= Number(product.stockCritico)
    );

    const stockPorCategoria = products.reduce((acumulado, product) => {
      const categoria = product.categoria || 'Sin categoría';
      acumulado[categoria] = (acumulado[categoria] || 0) + (Number(product.stock) || 0);
      return acumulado;
    }, {});

    const categorias = Object.keys(stockPorCategoria);

    return {
      barData: {
        labels,
        datasets: [
          {
            label: 'Unidades en stock',
            data: stock,
            backgroundColor: criticos.map((critico) =>
              critico ? 'rgba(220, 53, 69, 0.75)' : 'rgba(13, 110, 253, 0.75)'
            ),
            borderColor: criticos.map((critico) =>
              critico ? 'rgb(220, 53, 69)' : 'rgb(13, 110, 253)'
            ),
            borderWidth: 1,
            borderRadius: 6
          }
        ]
      },
      barOptions: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (contexto) => `${contexto.parsed.x} unidades`
            }
          }
        },
        scales: {
          x: {
            beginAtZero: true,
            ticks: { precision: 0 },
            title: { display: true, text: 'Unidades disponibles' }
          },
          y: { grid: { display: false } }
        }
      },
      doughnutData: {
        labels: categorias,
        datasets: [
          {
            label: 'Stock por categoría',
            data: categorias.map((categoria) => stockPorCategoria[categoria]),
            backgroundColor: categorias.map((_, indice) => PALETA[indice % PALETA.length]),
            borderWidth: 2,
            borderColor: '#ffffff',
            hoverOffset: 6
          }
        ]
      },
      doughnutOptions: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '62%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: { boxWidth: 12, usePointStyle: true }
          },
          tooltip: {
            callbacks: {
              label: (contexto) => `${contexto.label}: ${contexto.parsed} unidades`
            }
          }
        }
      }
    };
  }, [products]);

  useEffect(() => {
    // En Jest no hay canvas real: se evita inicializar Chart.js durante las pruebas.
    if (enPruebas || !barRef.current) return undefined;
    const chart = new Chart(barRef.current, {
      type: 'bar',
      data: barData,
      options: barOptions
    });
    return () => chart.destroy();
  }, [barData, barOptions]);

  useEffect(() => {
    if (enPruebas || !doughnutRef.current) return undefined;
    const chart = new Chart(doughnutRef.current, {
      type: 'doughnut',
      data: doughnutData,
      options: doughnutOptions
    });
    return () => chart.destroy();
  }, [doughnutData, doughnutOptions]);

  if (products.length === 0) {
    return (
      <div className="alert alert-info mb-4">
        No hay productos para graficar. Agrega o restaura productos para ver los indicadores.
      </div>
    );
  }

  return (
    <div className="row g-4 mb-4">
      <div className="col-lg-7">
        <div className="card shadow-sm h-100">
          <div className="card-body">
            <h2 className="h5 mb-1">Stock por producto</h2>
            <p className="text-secondary small mb-3">
              Unidades disponibles. Las barras rojas indican stock crítico.
            </p>
            <div style={{ height: 320 }}>
              <canvas ref={barRef} role="img" aria-label="Gráfico de stock por producto" />
            </div>
          </div>
        </div>
      </div>
      <div className="col-lg-5">
        <div className="card shadow-sm h-100">
          <div className="card-body">
            <h2 className="h5 mb-1">Stock por categoría</h2>
            <p className="text-secondary small mb-3">
              Distribución de las unidades disponibles en el catálogo.
            </p>
            <div style={{ height: 320 }}>
              <canvas ref={doughnutRef} role="img" aria-label="Gráfico de stock por categoría" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminCharts;
