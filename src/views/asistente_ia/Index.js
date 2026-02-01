/* eslint-disable prettier/prettier */
import React, { useState } from "react";
import axios from "axios";
import { marked } from "marked"; 
import {
  CCard,
  CCardBody,
  CFormInput,
  CButton,
  CListGroup,
  CListGroupItem,
} from "@coreui/react";

const Index = () => {
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!prompt.trim()) return;
    if (prompt.length > 500) {
      alert("El mensaje no puede exceder 500 caracteres.");
      return;
    }

    const newMessages = [...messages, { role: "user", text: prompt }];
    setMessages(newMessages);
    setPrompt("");
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:8000/api/ai/prompt",
        { prompt: prompt },
        { withCredentials: true }
      );

      setMessages((prev) => [
  ...prev,
  { role: "user", text: prompt },
  { role: "ai", text: marked.parse(res.data.response) }, // <-- Convertir Markdown a HTML
]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { role: "user", text: prompt },
        { role: "ai", text: "Error al obtener respuesta de IA" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <CCard className="shadow-sm mx-auto" style={{ maxWidth: "900px", minHeight: "700px" }}>
      <CCardBody style={{ display: "flex", flexDirection: "column", height: "100%" }}>
        <h5 className="mb-3">Asistente IA</h5>

        <CListGroup
          className="mb-3 flex-grow-1"
          style={{
            overflowY: "auto",
            padding: "10px",
            border: "1px solid #ddd",
            borderRadius: "5px",
          }}
        >
          {messages.length === 0 && (
            <CListGroupItem className="text-muted">
              Empieza escribiendo tu consulta arriba...
            </CListGroupItem>
          )}

          {messages.map((msg, i) => (
            <CListGroupItem
              key={i}
              className={msg.role === "ai" ? "bg-light text-dark" : "bg-dark text-white"}
              style={{ marginBottom: "8px", borderRadius: "5px", padding: "10px" }}
            >
              {msg.role === "ai" ? (
                <div>
                  <strong>Asistente:</strong>
                  <div dangerouslySetInnerHTML={{ __html: msg.text }} />
                </div>
              ) : (
                <div>
                  <strong>Tú:</strong> {msg.text}
                </div>
              )}
            </CListGroupItem>
          ))}

        </CListGroup>

        <div className="d-flex gap-2 mt-auto">
          <CFormInput
            placeholder="Escribe tu mensaje (max 500 caracteres)"
            value={prompt}
            maxLength={500}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <CButton color="dark" onClick={handleSend} disabled={loading}>
            {loading ? "Enviando..." : "Enviar"}
          </CButton>
        </div>
      </CCardBody>
    </CCard>
  );
};

export default Index;
