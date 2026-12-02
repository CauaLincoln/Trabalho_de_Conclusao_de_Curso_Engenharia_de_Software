"use client";

import { useEffect, useState } from "react";
import { API_BASE_URL } from "@/config/api";

export interface DocumentItem {
  id: number;
  file_name: string;
  file_url: string;
  doc_type: string;
  created_at?: string;
}

interface DocumentsTabProps {
  tripId: number;
  token: string | null;
}

export default function DocumentsTab({ tripId, token }: DocumentsTabProps) {
  const [showAddDoc, setShowAddDoc] = useState(false);
  const [docName, setDocName] = useState("");
  const [docType, setDocType] = useState("Passagem");
  const [docUrl, setDocUrl] = useState("");
  const [docList, setDocList] = useState<DocumentItem[]>([]);

  const loadDocuments = async () => {
    if (!token) return;
    try {
      const res = await fetch(`${API_BASE_URL}/trips/${tripId}/documents`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const docs = await res.json();
      setDocList(docs);
    } catch (err) {
      console.error("Erro ao carregar documentos:", err);
    }
  };

  useEffect(() => {
    let isMounted = true;
    if (!token) return;

    fetch(`${API_BASE_URL}/trips/${tripId}/documents`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((docs) => {
        if (isMounted) setDocList(docs);
      })
      .catch((err) => {
        console.error("Erro ao carregar documentos:", err);
      });

    return () => {
      isMounted = false;
    };
  }, [tripId, token]);

  const handleAddDoc = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;

    try {
      const response = await fetch(`${API_BASE_URL}/documents`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          document: {
            trip_id: tripId,
            file_name: docName,
            file_url: docUrl || "/mock-file.pdf",
            doc_type: docType,
          },
        }),
      });

      if (!response.ok) throw new Error("Erro ao enviar documento");

      setDocName("");
      setDocUrl("");
      setShowAddDoc(false);
      loadDocuments();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 space-y-4">
        <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
          <h3 className="font-bold text-neutral-100">Documentos da Viagem</h3>
          <button
            onClick={() => setShowAddDoc(!showAddDoc)}
            className="text-xs text-red-500 font-semibold hover:text-red-400"
          >
            {showAddDoc ? "Cancelar" : "+ Adicionar"}
          </button>
        </div>

        {showAddDoc && (
          <form onSubmit={handleAddDoc} className="bg-neutral-950 p-3.5 rounded-xl border border-neutral-800 space-y-3">
            <input
              type="text"
              placeholder="Nome do Documento (Ex: Passagens)"
              value={docName}
              onChange={(e) => setDocName(e.target.value)}
              required
              className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-500 text-neutral-100"
            />
            <input
              type="text"
              placeholder="Link ou URL Simulada do Arquivo"
              value={docUrl}
              onChange={(e) => setDocUrl(e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-500 text-neutral-100"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={docType}
                onChange={(e) => setDocType(e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-500 text-neutral-300"
              >
                <option value="Passagem">Passagem</option>
                <option value="Hospedagem">Hospedagem</option>
                <option value="Seguro Viagem">Seguro Viagem</option>
                <option value="Outros">Outros</option>
              </select>
              <button
                type="submit"
                className="w-full bg-red-600 text-white font-semibold py-2 rounded-lg text-xs hover:bg-red-500"
              >
                Salvar Documento
              </button>
            </div>
          </form>
        )}

        <div className="space-y-2">
          {docList && docList.length > 0 ? (
            docList.map((doc) => (
              <div key={doc.id} className="bg-neutral-950 p-3.5 rounded-xl border border-neutral-850 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-xl">📄</span>
                  <div>
                    <div className="font-semibold text-neutral-200 text-sm">{doc.file_name}</div>
                    <div className="text-[10px] text-neutral-500 font-bold uppercase">{doc.doc_type}</div>
                  </div>
                </div>
                <a
                  href={doc.file_url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 px-3 py-1.5 rounded-lg"
                >
                  Visualizar
                </a>
              </div>
            ))
          ) : (
            <p className="text-xs text-neutral-600 italic py-4 text-center">Nenhum documento anexado.</p>
          )}
        </div>
      </div>
    </div>
  );
}
