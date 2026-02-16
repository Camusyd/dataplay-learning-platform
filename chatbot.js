/**
 * DATAPLAY - Chatbot Autónomo v1.0
 * Incluye: Estilos inyectados, Estructura HTML y Lógica de conversación.
 */

(function() {
    // 1. INYECCIÓN DE ESTILOS CSS
    const chatStyles = `
        #dataplay-chat {
            position: fixed;
            bottom: 30px;
            right: 30px;
            z-index: 10000;
            font-family: 'Montserrat', sans-serif;
        }

        #chat-launcher {
            width: 65px;
            height: 65px;
            background: #00ffcc;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            box-shadow: 0 8px 25px rgba(0, 255, 204, 0.4);
            transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        #chat-launcher:hover { transform: scale(1.1) rotate(5deg); }

        #chat-container {
            display: none;
            width: 350px;
            height: 500px;
            background: #111;
            border: 1px solid #00ffcc;
            border-radius: 20px;
            position: absolute;
            bottom: 85px;
            right: 0;
            flex-direction: column;
            overflow: hidden;
            box-shadow: 0 15px 50px rgba(0,0,0,0.8);
            animation: slideUp 0.4s ease forwards;
        }

        @keyframes slideUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .chat-header {
            background: #00ffcc;
            padding: 18px;
            color: #000;
            font-weight: 700;
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 0.9rem;
            text-transform: uppercase;
        }

        #chat-messages {
            flex: 1;
            padding: 20px;
            overflow-y: auto;
            display: flex;
            flex-direction: column;
            gap: 15px;
            background: radial-gradient(circle at center, #1a1a1a 0%, #0d0d0d 100%);
        }

        .msg {
            max-width: 85%;
            padding: 12px 16px;
            border-radius: 18px;
            font-size: 0.85rem;
            line-height: 1.5;
            animation: fadeInChat 0.3s ease;
        }

        @keyframes fadeInChat {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
        }

        .bot-msg {
            background: #262626;
            color: #fff;
            align-self: flex-start;
            border-bottom-left-radius: 4px;
            border: 1px solid #333;
        }

        .user-msg {
            background: #00ffcc;
            color: #000;
            align-self: flex-end;
            border-bottom-right-radius: 4px;
            font-weight: 600;
        }

        .chat-options {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            padding: 15px;
            background: #111;
            border-top: 1px solid #222;
        }

        .opt-btn {
            background: transparent;
            border: 1px solid #00ffcc;
            color: #00ffcc;
            padding: 8px 15px;
            border-radius: 25px;
            font-size: 0.75rem;
            cursor: pointer;
            transition: 0.3s;
            font-family: 'Montserrat', sans-serif;
            font-weight: 500;
        }

        .opt-btn:hover {
            background: #00ffcc;
            color: #000;
            box-shadow: 0 0 10px rgba(0, 255, 204, 0.3);
        }

        /* Scrollbar personalizada */
        #chat-messages::-webkit-scrollbar { width: 4px; }
        #chat-messages::-webkit-scrollbar-thumb { background: #333; border-radius: 10px; }
    `;

    const styleSheet = document.createElement("style");
    styleSheet.innerText = chatStyles;
    document.head.appendChild(styleSheet);

    // 2. ESTRUCTURA HTML
    const chatHTML = `
        <div id="dataplay-chat">
            <div id="chat-container">
                <div class="chat-header">
                    <span>DataPlay Mentor 🤖</span>
                    <span onclick="toggleChat()" style="cursor:pointer; font-size: 1.5rem; line-height:0;">&times;</span>
                </div>
                <div id="chat-messages"></div>
                <div class="chat-options" id="chat-options"></div>
            </div>
            <div id="chat-launcher" onclick="toggleChat()">
                <span style="font-size: 1.8rem;">💬</span>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', chatHTML);

    // 3. DATOS DE CONVERSACIÓN (Árbol lógico)
    const chatData = {
        inicio: {
            texto: "¡Bienvenido a la élite del análisis deportivo! Soy tu mentor. ¿Cuál es tu objetivo principal?",
            opciones: [
                { texto: "Fichajes y Scouting", proximo: "scouting" },
                { texto: "Rendimiento Táctico", proximo: "entrenador" },
                { texto: "Ciencia de Datos", proximo: "data_science" }
            ]
        },
        scouting: {
            texto: "El Scouting moderno requiere manejar Big Data. ¿Buscas tu primer empleo en el sector?",
            opciones: [
                { texto: "Sí, quiero empezar", proximo: "estudiante_info" },
                { texto: "Ya tengo experiencia", proximo: "estudiante_info" }
            ]
        },
        estudiante_info: {
            texto: "Excelente. La especialización 'Data Scout' te dará el portafolio necesario. ¿Quieres ver el programa?",
            opciones: [
                { texto: "Ver Especialización", link: "perfil-estudiante.html" },
                { texto: "Volver", proximo: "inicio" }
            ]
        },
        entrenador: {
            texto: "¿Te gustaría aprender a usar datos para analizar al rival o para mejorar el físico de tus jugadores?",
            opciones: [
                { texto: "Ambas cosas", proximo: "entrenador_final" }
            ]
        },
        entrenador_final: {
            texto: "La ruta de 'Performance Analyst' es la ideal para cuerpos técnicos. ¿Te interesa?",
            opciones: [
                { texto: "Ver detalles tácticos", link: "perfil-entrenador.html" },
                { texto: "Hablar con un asesor", link: "contacto.html" }
            ]
        },
        data_science: {
            texto: "Entramos en terreno de algoritmos complejos. ¿Manejas Python o SQL?",
            opciones: [
                { texto: "Estoy aprendiendo", proximo: "analista_ok" },
                { texto: "Quiero profundizar", proximo: "analista_ok" }
            ]
        },
        analista_ok: {
            texto: "En 'Sports Data Science' construirás modelos predictivos reales. Mira los módulos:",
            opciones: [
                { texto: "Explorar Módulos Pro", link: "perfil-analista.html" },
                { texto: "Reiniciar charla", proximo: "inicio" }
            ]
        }
    };

    // 4. FUNCIONALIDAD
    window.toggleChat = function() {
        const chat = document.getElementById('chat-container');
        const messages = document.getElementById('chat-messages');
        const isOpen = chat.style.display === 'flex';
        
        chat.style.display = isOpen ? 'none' : 'flex';
        
        if (!isOpen && messages.innerHTML === "") {
            mostrarNodo("inicio");
        }
    };

    function mostrarNodo(id) {
        const nodo = chatData[id];
        const messagesContainer = document.getElementById('chat-messages');
        const optionsContainer = document.getElementById('chat-options');
        
        // Mensaje del Bot
        const botDiv = document.createElement('div');
        botDiv.className = 'msg bot-msg';
        botDiv.innerText = nodo.texto;
        messagesContainer.appendChild(botDiv);
        
        // Limpiar y Cargar Opciones
        optionsContainer.innerHTML = "";
        nodo.opciones.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'opt-btn';
            btn.innerText = opt.texto;
            btn.onclick = () => {
                if(opt.link) {
                    window.location.href = opt.link;
                } else {
                    agregarMensajeUsuario(opt.texto);
                    setTimeout(() => mostrarNodo(opt.proximo), 500);
                }
            };
            optionsContainer.appendChild(btn);
        });

        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    function agregarMensajeUsuario(texto) {
        const messagesContainer = document.getElementById('chat-messages');
        const userDiv = document.createElement('div');
        userDiv.className = 'msg user-msg';
        userDiv.innerText = texto;
        messagesContainer.appendChild(userDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
})();