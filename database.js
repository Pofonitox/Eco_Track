
// ==========================================
// ECOTRACK - CONEXION CON SUPABASE
// ==========================================

const SUPABASE_URL = "https://szavatddgmgvydjozsxr.supabase.co";

const SUPABASE_KEY = "sb_publishable_VA0AHp19VfpSiF2YxolD3A_jmEOKtoJ";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// Obtener todos los registros
async function obtenerRegistros() {
    const { data, error } = await supabaseClient
        .from("registros_residuos")
        .select("*")
        .order("date", { ascending: false });

    if (error) {
        console.error("Error al obtener registros:", error);
        throw error;
    }

    return data || [];
}

// Guardar un registro
async function guardarRegistro(registro) {
    const { data, error } = await supabaseClient
        .from("registros_residuos")
        .insert([registro])
        .select();

    if (error) {
        console.error("Error al guardar:", error);
        throw error;
    }

    return data[0];
}

// Eliminar un registro
async function eliminarRegistro(id) {
    const { error } = await supabaseClient
        .from("registros_residuos")
        .delete()
        .eq("id", id);

    if (error) {
        console.error("Error al eliminar:", error);
        throw error;
    }
}

// Eliminar todos los registros
async function eliminarTodosRegistros() {
    const { error } = await supabaseClient
        .from("registros_residuos")
        .delete()
        .not("id", "is", null);

    if (error) {
        console.error("Error al eliminar historial:", error);
        throw error;
    }
}

console.log("EcoTrack conectado con Supabase");
