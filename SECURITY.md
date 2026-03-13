# Política de Seguridad - DataPlay

## 🛡️ Compromiso de Seguridad
En **DataPlay**, la integridad de los datos académicos y deportivos es nuestra prioridad. Aunque este es un proyecto de carácter académico, seguimos prácticas estándar para asegurar que la información de los usuarios esté protegida contra accesos no autorizados.

## 🚀 Versiones Compatibles
Actualmente, solo proporcionamos actualizaciones de seguridad para la versión principal activa.

| Versión | Soportada |
| :--- | :--- |
| 1.0.x | ✅ Sí |
| < 1.0 | ❌ No |

## 🛠️ Medidas de Seguridad Implementadas

### 1. Row Level Security (RLS)
Nuestra base de datos en **Supabase** utiliza políticas de seguridad a nivel de fila. Esto garantiza que, aunque la `API KEY` sea pública en el frontend, los usuarios solo puedan realizar las acciones (SELECT, INSERT, UPDATE, DELETE) que su rol les permite según las reglas definidas en el servidor.

### 2. Validación Asíncrona
El acceso a los paneles administrativos no solo depende de la interfaz; cada petición es validada asíncronamente contra el estado del usuario (`Activo`/`Inactivo`) en la nube antes de renderizar datos sensibles.

### 3. Sanitización de Datos
Utilizamos la biblioteca cliente de Supabase, la cual parametriza automáticamente las consultas para prevenir ataques de **Inyección SQL**.

## 📞 Reporte de Vulnerabilidades
Si encuentras un error de seguridad o una vulnerabilidad en la plataforma, por favor **no abras un "Issue" público**. Queremos manejar estos reportes de manera responsable.

Por favor, envía un correo detallando el hallazgo a:
👉 **sydorange93@gmail.com**

Prometemos responder a los reportes de seguridad en un plazo de 48 a 72 horas con un plan de mitigación.

---
*Gracias por ayudarnos a mantener DataPlay seguro.*
