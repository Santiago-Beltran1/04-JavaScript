// bot/bot.js
require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');
const fs = require('fs');
const path = require('path');

const BOT_TOKEN = process.env.TELEGRAM_TOKEN || process.env.BOT_TOKEN;
if (!BOT_TOKEN) {
  console.error('Falta el token del bot. Añade TELEGRAM_TOKEN o BOT_TOKEN en .env');
  process.exit(1);
}

// Rutas de persistencia local
const DATA_DIR = path.join(__dirname, '..', 'bot_data');
const TICKETS_FILE = path.join(DATA_DIR, 'tickets.json');

// Asegurar carpeta de datos
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
// Inicializar archivo tickets si no existe
if (!fs.existsSync(TICKETS_FILE)) fs.writeFileSync(TICKETS_FILE, JSON.stringify([]));

/** Utilidades para tickets **/
function loadTickets() {
  try {
    return JSON.parse(fs.readFileSync(TICKETS_FILE, 'utf8') || '[]');
  } catch (e) {
    console.error('Error leyendo tickets:', e);
    return [];
  }
}
function saveTickets(tickets) {
  fs.writeFileSync(TICKETS_FILE, JSON.stringify(tickets, null, 2));
}
function createTicket(payload) {
  const tickets = loadTickets();
  const id = Date.now(); // simple unique id por timestamp
  const ticket = { id, estado: 'abierto', creado_en: new Date().toISOString(), ...payload };
  tickets.push(ticket);
  saveTickets(tickets);
  return ticket;
}

/** Estado en memoria por chat para flujos interactivos */
const chatState = new Map();

/** Keyboard principal */
const mainKeyboard = {
  reply_markup: {
    keyboard: [
      [{ text: 'Ayuda / FAQ' }, { text: 'Soporte (crear ticket)' }],
      [{ text: 'Documentación' }, { text: 'Contacto humano' }],
      [{ text: 'Configuración' }, { text: 'Salir' }]
    ],
    resize_keyboard: true
  }
};

/** Bot init */
const bot = new TelegramBot(BOT_TOKEN, { polling: true });
console.log('Bot de asistencia iniciado (polling).');

/** Manejo errores polling */
bot.on('polling_error', (err) => {
  console.error('Polling error:', err);
});

/** Comandos básicos */
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  const name = msg.from.first_name || msg.from.username || 'Usuario';
  const welcome = `👋 Hola ${name} — Bienvenido al centro de asistencia.\n\n` +
    `Selecciona una opción del menú o escribe /help para ver los comandos disponibles.`;
  chatState.delete(chatId);
  bot.sendMessage(chatId, welcome, mainKeyboard);
});

bot.onText(/\/help/, (msg) => {
  const chatId = msg.chat.id;
  const text =
    `Comandos disponibles:\n` +
    `/start - Inicio y menú principal\n` +
    `/help - Esta ayuda\n` +
    `/tickets - (admin) listar tickets de soporte\n\n` +
    `También puedes usar los botones del menú.`;
  bot.sendMessage(chatId, text);
});

/** Admin: listar tickets si ADMIN_CHAT_ID coincide */
bot.onText(/\/tickets/, (msg) => {
  const chatId = msg.chat.id;
  const ADMIN_CHAT_ID = process.env.ADMIN_CHAT_ID;
  if (!ADMIN_CHAT_ID || String(chatId) !== String(ADMIN_CHAT_ID)) {
    return bot.sendMessage(chatId, 'Acceso denegado. Este comando es solo para administradores.');
  }
  const tickets = loadTickets();
  if (tickets.length === 0) return bot.sendMessage(chatId, 'No hay tickets registrados.');
  // Mostrar resumen de tickets
  const lines = tickets.slice().reverse().map(t => `#${t.id} [${t.estado}] ${t.titulo || t.tipo} - ${t.creado_en}`);
  bot.sendMessage(chatId, `Tickets (${tickets.length}):\n\n` + lines.join('\n'), { disable_web_page_preview: true });
});

/** FAQ inline keyboard (callback queries) */
const faqKeyboard = {
  reply_markup: {
    inline_keyboard: [
      [{ text: '¿Cómo crear un ticket?', callback_data: 'faq_create_ticket' }],
      [{ text: '¿Tiempos de respuesta?', callback_data: 'faq_response_time' }],
      [{ text: 'Política de privacidad', callback_data: 'faq_privacy' }],
      [{ text: 'Volver al menú', callback_data: 'faq_back' }]
    ]
  }
};

/** Documentación inline keyboard */
const docKeyboard = {
  reply_markup: {
    inline_keyboard: [
      [{ text: 'Guía rápida de uso', callback_data: 'doc_quickstart' }],
      [{ text: 'API pública (endpoints)', callback_data: 'doc_api' }],
      [{ text: 'Volver al menú', callback_data: 'doc_back' }]
    ]
  }
};

/** Handler de callback queries (botones inline) */
bot.on('callback_query', async (callbackQuery) => {
  const msg = callbackQuery.message;
  const chatId = msg.chat.id;
  const data = callbackQuery.data;

  // Responder a la callback para quitar spinner
  await bot.answerCallbackQuery(callbackQuery.id);

  if (data === 'faq_create_ticket') {
    return bot.sendMessage(chatId, 'Para crear un ticket: ve al menú -> Soporte (crear ticket) y sigue el asistente paso a paso.', mainKeyboard);
  }
  if (data === 'faq_response_time') {
    return bot.sendMessage(chatId, 'Nuestros tiempos de respuesta estándar son: 24-48 horas hábiles. En emergencias, contacta al soporte humano.', mainKeyboard);
  }
  if (data === 'faq_privacy') {
    return bot.sendMessage(chatId, 'Tu información se usa solo para procesar tu solicitud. Puedes solicitar eliminación en cualquier momento.', mainKeyboard);
  }
  if (data === 'faq_back') {
    return bot.sendMessage(chatId, 'Volviendo al menú principal.', mainKeyboard);
  }

  if (data === 'doc_quickstart') {
    return bot.sendMessage(chatId, 'Guía rápida: 1) Usa "Soporte" para crear tickets. 2) Proporciona información clara. 3) Revisa tu email (si lo proporcionaste).', mainKeyboard);
  }
  if (data === 'doc_api') {
    return bot.sendMessage(chatId, 'Nuestra API pública está en /api (aún en construcción). Para acceso específico, pide al administrador.', mainKeyboard);
  }
  if (data === 'doc_back') {
    return bot.sendMessage(chatId, 'Volviendo al menú principal.', mainKeyboard);
  }

  // Otros callbacks...
  return bot.sendMessage(chatId, 'Acción no reconocida.', mainKeyboard);
});

/** Manejo de mensajes de texto (botones del teclado y diálogo) */
bot.on('message', async (msg) => {
  // ignorar comandos (ya manejados)
  if (msg.text && msg.text.startsWith('/')) return;

  const chatId = msg.chat.id;
  const text = (msg.text || '').trim();

  // Si hay estado activo, lo manejamos
  const state = chatState.get(chatId);

  // Flujo de creación de ticket (multi-step)
  if (state && state.flow === 'create_ticket') {
    try {
      if (state.step === 1) {
        // Recibimos tipo/título corto
        state.payload = state.payload || {};
        state.payload.titulo = text.slice(0, 200);
        state.step = 2;
        chatState.set(chatId, state);
        return bot.sendMessage(chatId, 'Describe el problema con más detalle (máx 1500 caracteres):', { reply_markup: { remove_keyboard: true } });
      }
      if (state.step === 2) {
        state.payload.descripcion = text.slice(0, 1500);
        state.step = 3;
        chatState.set(chatId, state);
        return bot.sendMessage(chatId, '¿Cuál es la prioridad? (Baja / Media / Alta)', { reply_markup: { keyboard: [['Baja','Media','Alta']], one_time_keyboard: true, resize_keyboard: true } });
      }
      if (state.step === 3) {
        const prioridad = ['Baja','Media','Alta'].includes(text) ? text : 'Media';
        state.payload.prioridad = prioridad;
        state.step = 4;
        chatState.set(chatId, state);
        return bot.sendMessage(chatId, 'Por favor, deja un email o número de contacto (opcional). Si no, escribe "ninguno":', { reply_markup: { remove_keyboard: true } });
      }
      if (state.step === 4) {
        state.payload.contacto = (text.toLowerCase() === 'ninguno') ? null : text.slice(0, 200);
        // confirmar creación
        const payload = {
          tipo: state.payload.titulo || 'Soporte general',
          titulo: state.payload.titulo,
          descripcion: state.payload.descripcion,
          prioridad: state.payload.prioridad,
          contacto: state.payload.contacto,
          solicitante: { id: chatId, usuario: msg.from.username || msg.from.first_name || 'desconocido' }
        };
        const ticket = createTicket(payload);
        chatState.delete(chatId);
        await bot.sendMessage(chatId, `✅ Ticket creado con éxito. ID: #${ticket.id}\nResumen: ${ticket.titulo}\nPrioridad: ${ticket.prioridad}\nNuestro equipo te contactará pronto.`, mainKeyboard);
        // Notificar admin si ADMIN_CHAT_ID está configurado
        const ADMIN_CHAT_ID = process.env.ADMIN_CHAT_ID;
        if (ADMIN_CHAT_ID) {
          const notify = `Nuevo ticket #${ticket.id}\nDe: ${payload.solicitante.usuario} (${payload.solicitante.id})\nTitulo: ${ticket.titulo}\nPrioridad: ${ticket.prioridad}\nContacto: ${ticket.contacto || '---'}\nDescripcion: ${ticket.descripcion}`;
          bot.sendMessage(ADMIN_CHAT_ID, notify);
        }
        return;
      }
    } catch (err) {
      console.error('Error en flujo create_ticket:', err);
      chatState.delete(chatId);
      return bot.sendMessage(chatId, 'Ocurrió un error procesando tu ticket. Intenta de nuevo.', mainKeyboard);
    }
  }

  // Si no hay estado, manejar botones del menú
  switch (text) {
    case 'Ayuda / FAQ':
      return bot.sendMessage(chatId, 'Selecciona una pregunta frecuente:', faqKeyboard);
    case 'Soporte (crear ticket)':
      // iniciar flujo de creación de ticket
      chatState.set(chatId, { flow: 'create_ticket', step: 1, payload: {} });
      return bot.sendMessage(chatId, 'Vamos a crear un ticket de soporte.\nPrimero, escribe un título corto o tipo de solicitud (ej: "Error en login"):', { reply_markup: { remove_keyboard: true } });
    case 'Documentación':
      return bot.sendMessage(chatId, 'Selecciona la documentación que necesitas:', docKeyboard);
    case 'Contacto humano':
      {
        const admin = process.env.ADMIN_CONTACT || process.env.ADMIN_CHAT_ID;
        const contactMsg = admin ? `Para contacto humano directo, habla con el administrador (ID: ${admin}).` :
          'Para contacto humano directo, deja un ticket en "Soporte (crear ticket)" y marca prioridad "Alta".';
        return bot.sendMessage(chatId, contactMsg, mainKeyboard);
      }
    case 'Configuración':
      return bot.sendMessage(chatId, 'Configuración disponible:\n- Idioma (próximamente)\n- Preferencias de notificación (próximamente)', mainKeyboard);
    case 'Salir':
      // confirmación de salida
      chatState.set(chatId, { flow: 'exit_confirm' });
      return bot.sendMessage(chatId, '¿Seguro que quieres salir? Escribe "confirmar salir" para detener el bot en tu sesión local (no detendrá el proceso para otros usuarios).', { reply_markup: { remove_keyboard: true } });
    default:
      if (state && state.flow === 'exit_confirm' && text.toLowerCase() === 'confirmar salir') {
        chatState.delete(chatId);
        // Nota: no detenemos el proceso global al salir un usuario; solo confirmamos cierre de su sesión
        return bot.sendMessage(chatId, 'Has salido de la sesión del bot. Para volver escribe /start', { reply_markup: { remove_keyboard: true } });
      }
      // Mensaje por defecto
      return bot.sendMessage(chatId, 'No entendí tu solicitud. Usa el menú o escribe /help.', mainKeyboard);
  }
});
