# SOP-001: Protocolo de Gestión de Cambios y Evolución del Framework
## 1. Propósito
Establecer un flujo de trabajo estandarizado para la actualización del framework ante cambios en el software bajo prueba. Este proceso garantiza que la especificación (Gherkin), la arquitectura (POM) y la estabilidad (Locators) se mantengan sincronizadas.

## 2. El Flujo de Trabajo SDD (Paso a Paso)
Cuando surge un cambio (una nueva historia de usuario o un bug), el agente debe seguir este orden jerárquico:

### Fase A: Actualización de la Especificación (The Truth)
- **Modificar el Esquema/Contrato:** Si el cambio afecta a los datos, actualizar primero los archivos de esquema en src/support/data/schemas/.

- **Actualizar el Gherkin:** Modificar o crear el archivo .feature correspondiente. No se escribe código sin un paso de Gherkin previo.

### Fase B: Preparación del Entorno
- **Crear Rama:** Crear una rama feature/* o fix/* siguiendo el ADR-002.

- **Sincronizar Runner:** Crear el archivo .spec.ts espejo en src/runner/ (si es una funcionalidad nueva).

### Fase C: Implementación en Capas (Bottom-Up)
El agente debe actualizar las capas en este orden para asegurar que TypeScript detecte errores de referencia:

- **Pages:** 
    - Actualizar selectores en src/pages/.
    - ⚠️ **CRITERIO DE ACEPTACIÓN:** El agente debe aplicar la jerarquía de prioridad:

        - _getByRole_ / _getByLabel_ / _getByText_ (User-facing).

        - _getByTestId_ (Contrato QA-Dev).

        - _Atributo CSS estable_ (Último recurso).

    - Si se usa un selector de Nivel 3, se debe dejar un comentario // *TODO explicando por qué no se pudo usar uno de mayor prioridad*.

- **Support/Data:** Ajustar los generadores de faker.js para que coincidan con el nuevo esquema.

- **Actions & Questions:** Refactorizar la lógica de interacción y las validaciones.

- **Steps:** Actualizar los Step Definitions para conectar el nuevo Gherkin con las nuevas Actions.

## 3. Ejemplo de Aplicación del Proceso
**Escenario:** El equipo de desarrollo cambió el formulario de Registro. Ahora pide "Teléfono" y el botón ya no dice "Enviar" sino "Crear Cuenta".

|Paso|Acción del Agente|Resultado esperado|
|----|-----------------|------------------|
|1. Spec|Edita auth_register.feature agregando el paso And el usuario ingresa su teléfono.|Gherkin actualizado.|
|2. Schema|Agrega el campo phone: string a la interfaz User en support/data/.|TS arroja error en el generador.|
|3. Data Gen|Actualiza UserGenerator.ts con faker.phone.number().|Error de TS desaparece.|
|4. Page|Cambia el selector del botón y agrega el locator del campo teléfono.|Selectores actualizados.|
|5. Action|Actualiza el método fillRegisterForm para que reciba y use el teléfono.|Lógica de interacción lista.|
|6. Step|"Crea el ""Glue code"" para el nuevo paso del Gherkin."|Test listo para ejecutar.|

## 4. Lista de Verificación de Calidad (Checklist)
Antes de realizar el commit, el agente debe marcar como cumplidos los siguientes puntos:

[ ] **Atomicidad:** ¿El nuevo test puede ejecutarse de forma independiente?

[ ] **Resiliencia (ADR-003):** ¿Se evitaron XPaths absolutos y selectores basados en jerarquía visual?

[ ] **Tipado:** ¿Se evitaron los tipos any en las nuevas interfaces?

[ ] **Limpieza:** ¿Se ejecutó npm run lint y se corrigieron los errores de formato?

[ ] **Convención (ADR-002):** ¿El mensaje de commit sigue el estándar de Conventional Commits? (ej. feat(billing): add credit card validation).

## 5. Control de Calidad y Cierre (Definition of Done)
Para considerar un cambio como "Completado", el agente debe verificar:

- **Ejecución Local:** El test pasa en modo headless y ui.

- **Linting:** Ejecutar npm run lint y corregir cualquier advertencia.

- **Documentación:** Si el cambio es una decisión arquitectónica nueva, se debe abrir un nuevo ADR.

- **Commit Semántico:** Realizar el commit siguiendo la norma (ej: feat(auth): add phone field to register flow).

## 6. Diagrama del Ciclo de Cambio

``` mermaid
graph TD
    A[Requerimiento/Cambio] --> B[Actualizar .feature / Schema]
    B --> C[Implementar Page Object]
    
    subgraph "Control ADR-003"
    C --> D{¿Locator es Resiliente?}
    D -- No --> E[Refactorizar a getByRole o TestId]
    E --> D
    D -- Sí --> F[Continuar con Actions/Steps]
    end
    
    F --> G[Ejecución Local & Lint]
    G --> H{¿Pass?}
    H -- No --> F
    H -- Sí --> I[Commit Semántico & PR]
```