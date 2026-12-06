// js/cloud-sync.js
(function () {
  const SUPABASE_URL = "https://hwtnijuhyjhzudwgnjgv.supabase.co";
  const SUPABASE_KEY = "sb_publishable_buWq3f7QvzanhK1r3eOuqQ_wYKXV0dK";

  const HEADERS = {
    "Content-Type": "application/json",
    "apikey": SUPABASE_KEY,
    "Authorization": `Bearer ${SUPABASE_KEY}`
  };

  const STORAGE_SESION_KEY = "astroaula_sesion_alumno";

  function obtenerSesionLocal() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_SESION_KEY) || "null");
    } catch {
      return null;
    }
  }

  function guardarSesionLocal(alumno) {
    localStorage.setItem(STORAGE_SESION_KEY, JSON.stringify(alumno));
  }

  function cerrarSesionLocal() {
    localStorage.removeItem(STORAGE_SESION_KEY);
  }

  async function registrarEstudiante({ codigo_alumno, nombre_completo, nivel_grado, pin_acceso }) {
    const payload = {
      codigo_alumno: codigo_alumno.trim().toUpperCase(),
      nombre_completo: nombre_completo.trim(),
      nivel_grado: nivel_grado.trim(),
      pin_acceso: pin_acceso.trim()
    };

    const res = await fetch(`${SUPABASE_URL}/rest/v1/estudiantes`, {
      method: "POST",
      headers: { ...HEADERS, "Prefer": "return=representation" },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || "No se pudo registrar el estudiante.");
    }

    const [creado] = await res.json();
    guardarSesionLocal(creado);
    return creado;
  }

  async function iniciarSesionEstudiante(codigo_alumno, pin_acceso) {
    const cod = encodeURIComponent(codigo_alumno.trim().toUpperCase());
    const url = `${SUPABASE_URL}/rest/v1/estudiantes?codigo_alumno=eq.${cod}&select=*`;

    const res = await fetch(url, { headers: HEADERS });
    if (!res.ok) throw new Error("Error al consultar el estudiante.");

    const rows = await res.json();
    const alumno = rows[0];

    if (!alumno || alumno.pin_acceso !== pin_acceso.trim()) {
      throw new Error("Código o PIN incorrecto.");
    }

    guardarSesionLocal(alumno);
    return alumno;
  }

  async function guardarProgresoNube({ codigo_alumno, materia, tema, puntaje = 0, completado = false, datos_extra = {} }) {
    const payload = {
      codigo_alumno: codigo_alumno.trim().toUpperCase(),
      materia,
      tema,
      puntaje,
      completado,
      datos_extra,
      actualizado_en: new Date().toISOString()
    };

    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/progreso_estudiante?on_conflict=codigo_alumno,materia,tema`,
      {
        method: "POST",
        headers: {
          ...HEADERS,
          "Prefer": "resolution=merge-duplicates,return=representation"
        },
        body: JSON.stringify(payload)
      }
    );

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || "No se pudo sincronizar el progreso.");
    }

    return await res.json();
  }

  async function cargarProgresoNube(codigo_alumno) {
    const cod = encodeURIComponent(codigo_alumno.trim().toUpperCase());
    const url = `${SUPABASE_URL}/rest/v1/progreso_estudiante?codigo_alumno=eq.${cod}&select=*`;

    const res = await fetch(url, { headers: HEADERS });
    if (!res.ok) throw new Error("No se pudo cargar el progreso desde la nube.");

    return await res.json();
  }

  window.AstroCloud = {
    obtenerSesionLocal,
    guardarSesionLocal,
    cerrarSesionLocal,
    registrarEstudiante,
    iniciarSesionEstudiante,
    guardarProgresoNube,
    cargarProgresoNube
  };
})();