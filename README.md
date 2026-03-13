# 🏀 DataPlay: Ecosistema de Analítica Deportiva e Inteligencia de Datos

**DataPlay** es una plataforma de alta ingeniería diseñada para la democratización del análisis de datos en el baloncesto profesional. El proyecto integra una arquitectura de frontend moderna, un motor de procesamiento de datos en Python y una infraestructura de backend basada en la nube (Supabase) para ofrecer una experiencia de usuario segura, escalable y basada en métricas reales.

---

## 🌐 Plataforma Operativa

* 🔗 **Interfaz de Usuario (Frontend):** [https://camusyd.github.io/dataplay-learning-platform/](https://camusyd.github.io/dataplay-learning-platform/)
* 📊 **Centro de Analítica (Dashboard):** [https://nba-dashboard-camusyd.streamlit.app](https://nba-dashboard-camusyd.streamlit.app)

---

## 🎯 Arquitectura del Sistema

El ecosistema DataPlay se basa en un modelo de tres capas para garantizar la modularidad y el rendimiento:

### 1. Capa de Presentación (Frontend)
Desarrollada bajo estándares de **HTML5, CSS3 y JavaScript**, con un enfoque de diseño *High-Tech* optimizado para el análisis de datos.
* **Diseño Responsivo:** Adaptabilidad total a dispositivos móviles y de escritorio.
* **Estilo Visual:** Estética inspirada en videojuegos retro y estilos deportivos, con fondos oscuros y acentos en verde neón/azul eléctrico.

### 2. Capa de Datos y Persistencia (BaaS)
La plataforma utiliza **Supabase** para robustecer la integridad de la información:
* **Base de Datos Relacional:** Motor **PostgreSQL** para perfiles de usuario y registros.
* **Autenticación (Supabase Auth):** Gestión segura de credenciales mediante JWT.
* **Formularios:** Uso complementario de *FormSubmit* para captación rápida de leads sin backend propio.

### 3. Capa Analítica (Data Science)
Motor de procesamiento avanzado en **Python 3.12**:
* **Ingesta:** Conexión en tiempo real con la `nba_api`.
* **Procesamiento ETL:** Uso de `Pandas` para la limpieza y carga de datos.
* **Visualización:** Gráficos interactivos mediante `Plotly` y `Streamlit`.

---

## 🧱 Estructura y Contenido

### 🔹 Módulos del Sitio Web (Frontend)
| Archivo | Descripción |
| :--- | :--- |
| `index.html` | Home con arquitectura de navegación y CTA. |
| `login.html` | Módulo de autenticación vinculado a Supabase. |
| `admin.html` | Panel de gestión administrativa y control de KPIs. |
| `cursos.html` | Detalles de formación en analítica deportiva. |
| `dashboard.html` | Contenedor para el dashboard embebido vía `<iframe>`. |
| `contacto.html` | Formulario funcional de contacto. |
| `styles.css` | Framework visual (Tipografías: Orbitron & Montserrat). |

### 🔹 Motor de Analítica (Python + Streamlit)
| Archivo | Descripción |
| :--- | :--- |
| `app.py` | Lógica de procesamiento y renderizado estable. |
| `shinyapp.py` | Variante experimental con Shiny para Python. |
| `requirements.txt` | Gestión de dependencias técnicas. |

**Funcionalidades del Dashboard:**
* **Visualizaciones:** Top 15 PTS, AST, FG3M y análisis de correlación Minutos vs FG%.
* **Filtros Dinámicos:** Temporada, equipo, jugador y posición.
* **Exportación:** Generación de reportes en CSV y PDF.

---

## 🛠️ Stack Tecnológico

* **Frontend:** HTML5, CSS3, JavaScript (Vanilla).
* **Backend & DB:** Supabase (PostgreSQL).
* **Data Science:** Python 3.12, Pandas, Plotly, Streamlit, nba_api.
* **Despliegue:** GitHub Pages / Streamlit Cloud.
* **Versionamiento:** Git / GitHub (CI/CD).

---

## ⚙️ Instalación Local

### Requisitos
* Python 3.9+
* Gestor de paquetes `pip`

### Pasos
1. **Clonar el repositorio:**
   ```bash
   git clone [https://github.com/Camusyd/dataplay-learning-platform.git](https://github.com/Camusyd/dataplay-learning-platform.git) 
   cd dataplay-learning-platform


