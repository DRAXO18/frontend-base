/* eslint-disable prettier/prettier */
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  CRow,
  CCol,
  CCard,
  CCardBody,
  CCardHeader,
  CWidgetStatsA,
} from "@coreui/react";

import {
  CChartBar,
  CChartPie,
  CChartLine,
} from "@coreui/react-chartjs";

const Dashboard = () => {
  const [data, setData] = useState(null);

  const fetchDashboard = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8000/api/dashboard/resumen",
        { withCredentials: true }
      );

      setData(res.data);
    } catch (error) {
      console.error("Error al obtener estadísticas del dashboard:", error);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (!data) return <p>Cargando dashboard...</p>;

  return (
    <>
      {/* TARJETAS */}
      <CRow>
        <CCol sm={6} lg={3}>
          <CWidgetStatsA
            color="primary"
            value={data.productos_total}
            title="Productos"
          />
        </CCol>

        <CCol sm={6} lg={3}>
          <CWidgetStatsA
            color="info"
            value={data.categorias_total}
            title="Categorías"
          />
        </CCol>

        <CCol sm={6} lg={3}>
          <CWidgetStatsA
            color="warning"
            value={data.marcas_total}
            title="Marcas"
          />
        </CCol>

        <CCol sm={6} lg={3}>
          <CWidgetStatsA
            color="success"
            value={data.ventas_total}
            title="Ventas"
          />
        </CCol>
      </CRow>

      {/* GRÁFICO BARRAS – Ventas mensuales */}
      <CRow className="mt-4">
        <CCol lg={8}>
          <CCard>
            <CCardHeader>Ventas Mensuales</CCardHeader>
            <CCardBody>
              <CChartBar
                data={{
                  labels: data.ventas_mensuales.map((v) => "Mes " + v.mes),
                  datasets: [
                    {
                      label: "Ventas (S/.)",
                      backgroundColor: "#4e73df",
                      data: data.ventas_mensuales.map((v) => v.total),
                    },
                  ],
                }}
              />
            </CCardBody>
          </CCard>
        </CCol>

        {/* PIE – Productos por categoría */}
        <CCol lg={4}>
          <CCard>
            <CCardHeader>Productos por Categoría</CCardHeader>
            <CCardBody>
              <CChartPie
                data={{
                  labels: data.productos_por_categoria.map((c) => c.nombre),
                  datasets: [
                    {
                      data: data.productos_por_categoria.map((c) => c.total),
                      backgroundColor: [
                        "#4e73df",
                        "#1cc88a",
                        "#36b9cc",
                        "#f6c23e",
                        "#e74a3b",
                      ],
                    },
                  ],
                }}
              />
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      {/* PIE – Métodos de pago */}
      <CRow className="mt-4">
        <CCol lg={6}>
          <CCard>
            <CCardHeader>Ventas por Método de Pago</CCardHeader>
            <CCardBody>
              <CChartPie
                data={{
                  labels: data.ventas_por_metodo.map((x) => x.metodo_pago || "Sin definir"),
                  datasets: [
                    {
                      data: data.ventas_por_metodo.map((x) => x.total),
                      backgroundColor: ["#20c997", "#6610f2", "#fd7e14", "#adb5bd"],
                    },
                  ],
                }}
              />
            </CCardBody>
          </CCard>
        </CCol>

        {/* LINE – Ventas mensuales tendencia */}
        <CCol lg={6}>
          <CCard>
            <CCardHeader>Tendencia de Ventas</CCardHeader>
            <CCardBody>
              <CChartLine
                data={{
                  labels: data.ventas_mensuales.map((v) => "Mes " + v.mes),
                  datasets: [
                    {
                      label: "Total (S/.)",
                      borderColor: "#4e73df",
                      data: data.ventas_mensuales.map((v) => v.total),
                    },
                  ],
                }}
              />
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </>
  );
};

export default Dashboard;
