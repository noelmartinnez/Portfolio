// Translatable text for data collections, keyed by the same `id` as the invariant
// bases in src/constants/index.js. LanguageContext zips them together.

export const dataTranslations = {
  en: {
    experiences: {
      "fundamentia": {
        "title": "Backend Software Engineer",
        "company_name": "Fundamentia",
        "date": "March 2025 - August 2026",
        "location": "Elche, Valencian Community, Spain · Hybrid",
        "groups": [
          {
            "name": "PrivacyShield",
            "kind": "AI document anonymisation",
            "metrics": ["F1 99%", "20+ entities"],
            "items": [
              "Sole backend: microservices and REST APIs (Java, Spring Boot, Kafka, MySQL).",
              "LLMs with Spring AI and Azure AI Foundry to detect 20+ entity types.",
              "NER fine-tuning (PyTorch, Hugging Face) up to F1 90%; caching to cut inference cost."
            ]
          },
          {
            "name": "SimplÿData",
            "kind": "Document processing for banking",
            "metrics": ["In production"],
            "items": [
              "Java microservices in production at Spain's main banks.",
              "Open-source LLMs (Qwen, Gemma) served with vLLM to extract data."
            ]
          },
          {
            "name": "Document RPA",
            "kind": "Procedure automation",
            "metrics": ["~400 docs/month", "~100 h saved"],
            "items": [
              "Java and Node.js bots (Selenium, Puppeteer) that fill in web procedures on their own."
            ]
          }
        ]
      },
      "altia": {
        "title": "Backend & Infrastructure Engineer",
        "company_name": "Altia",
        "date": "September 2024 - March 2025",
        "location": "Alicante, Valencian Community, Spain · Hybrid",
        "groups": [
          {
            "name": "HUNTERS",
            "kind": "Corporate intranet",
            "metrics": ["85% coverage", "L3"],
            "items": [
              "Microservices and REST APIs with Java, Spring Boot and Spring Cloud.",
              "PostgreSQL and Oracle: schema design and query tuning.",
              "Docker and Kubernetes; CI/CD with Jenkins, Harbor and Argo CD.",
              "Tests with JUnit and Mockito · L3 incidents · BPM with Camunda."
            ]
          }
        ]
      }
    },
    projects: {
      connect4: {
        name: "Connect Four AI",
        blurb: "An AI that plays Connect Four.",
        bullets: ["MinMax with Alpha-Beta pruning", "Classic adversarial search"],
        description:
          "An artificial intelligence algorithm that plays Connect 4 using classic adversarial search techniques. Its decision engine is based on the MinMax algorithm optimised with Alpha-Beta pruning.",
      },
      starwars: {
        name: "StarWars APP",
        blurb: "A mobile encyclopaedia of the Star Wars universe.",
        bullets: ["Ionic + AngularJS", "Data from a REST API", "Characters, planets, ships and films"],
        description:
          "Application developed with Ionic Framework and AngularJS that acts as an interactive encyclopaedia of the Star Wars universe. The app uses an external REST API to obtain data on characters, planets, ships and films, presented in a responsive mobile interface.",
      },
      autobnb: {
        name: "AutoBnB",
        blurb: "Airbnb-style vehicle rental platform (final degree project, 9/10).",
        bullets: ["Java, Spring Boot and Hibernate", "Time-slot booking", "Dynamic pricing"],
        description:
          "Vehicle rental platform (Final Degree Project, 9/10): a full-stack, Airbnb-style web app built with Java, Spring Boot and Hibernate, with listing, search and time-slot booking plus dynamic pricing.",
      },
      mnist: {
        name: "MNIST Digit Classifier",
        blurb: "Handwritten digit classifier.",
        bullets: ["Neural networks on MNIST", "Several architectures compared", "Intelligent Systems (UA)"],
        description:
          "Academic project for the Intelligent Systems course (Computer Engineering, University of Alicante) that trains and evaluates neural networks to classify handwritten digits from the MNIST dataset, including experiments with several architectures to compare and improve accuracy.",
      },
      backprop: {
        name: "Backpropagation from Scratch",
        blurb: "Backpropagation implemented from scratch.",
        bullets: ["Multilayer perceptron", "Forward propagation", "Worked examples"],
        description:
          "Project that implements a multilayer perceptron and its forward propagation phase from scratch, with worked examples that walk through how the backpropagation algorithm updates weights during supervised learning.",
      },
      imgtwin: {
        name: "ImgTwin",
        blurb: "Finds duplicate images by similarity.",
        bullets: ["MobileNet embeddings (TensorFlow)", "PCA compression and FAISS index", "UI to review and delete"],
        description:
          "A tool that detects duplicate images: it extracts image embeddings with MobileNet (TensorFlow), compresses them with PCA and indexes them with FAISS for fast similarity search. It includes an interface to review and delete the matches.",
      },
    },
    freelance: {
      esencia: {
        name: "ESENCIA",
        client: "Wellness centre · Maite Pomares Agulló",
        description:
          "Official website for a wellness and beauty centre: services catalogue, FAQs, contact form and a direct booking call-to-action.",
      },
      anabelperez: {
        name: "Anabel Pérez Lara",
        client: "Personal portfolio",
        description:
          "Bilingual portfolio (ES/EN) showcasing her academic and professional work. Built in React and deployed on Vercel, with a typographic design, smooth animations and a fully responsive layout.",
      },
    },
    certificados: {
      aifluency: {
        name: "AI Fluency: Framework & Foundations",
        description:
          "Certifies the ability to collaborate with AI systems effectively, efficiently, ethically and safely, following Anthropic's AI Fluency framework.",
      },
      js: {
        name: "JavaScript",
        description:
          "Demonstrating skills in implementing fundamental programming strategies in JavaScript, in accordance with industry standards and best practices.",
      },
      jenkins: {
        name: "Jenkins",
        description:
          "Validating skills in the configuration and administration of Jenkins, a continuous integration and continuous delivery (CI/CD) tool, to automate development and deployment processes.",
      },
      cloud: { name: "Cloud Computing" },
    },
    educacion: {
      ua: {
        institution: "University of Alicante",
        degree: "Bachelor's Degree in Computer Engineering",
        date: "2020 - 2024",
        details: "Final Degree Project: 9/10",
      },
    },
    idiomas: {
      spanish: { name: "Spanish", level: "Native" },
      english: { name: "English", level: "B1" },
      valenciano: { name: "Valencian", level: "C1" },
    },
    skills: {
      languages: { category: "Languages" },
      backend: {
        category: "Backend",
        skills: ["Spring Boot", "Spring Cloud", "Spring Security", "Hibernate", "Camunda (BPM)", "REST APIs", "Microservices"],
      },
      data: { category: "Data & Messaging" },
      ai: { category: "AI & LLMs" },
      devops: { category: "DevOps, Testing & RPA" },
    },
    demos: {
      ner: {
        title: "Live NER + Anonymization",
        shortTitle: "Anonymizer",
        concept:
          "A miniature version of the NER and anonymisation pipeline I built for PrivacyShield. Type whatever you like and watch the entities get anonymised.",
        ui: {
          sampleText:
            "Please contact John Miller at john.miller@example.com or call +1 415-555-0182. His ID number is 12345678Z, born on 03/14/1990. IBAN: ES91 2100 0418 4502 0005 1332.",
          legend: {
            person: "Person",
            email: "Email",
            date: "Date",
            dni: "ID number",
            phone: "Phone",
            iban: "IBAN",
          },
          outputLabel: "OUTPUT",
          detectLabel: "Detect",
          anonymizeLabel: "Anonymize",
          placeholder: "Type or paste text with personal data…",
        },
      },
      tokenizer: {
        title: "Live Tokenizer",
        shortTitle: "Tokenizer",
        concept:
          "Type anything and watch it get split into tokens the way an LLM would see it. Switch between word, subword and character segmentation to see how the same sentence turns into a very different number of tokens - and a different cost.",
        ui: {
          sampleText: "Backend engineers fine-tune transformers to anonymize personal data.",
          modeLabels: { word: "Word", subword: "Subword", char: "Character" },
          outputLabel: "OUTPUT",
          tokensLabel: "Tokens",
          costLabel: "Est. cost",
        },
      },
    },
  },

  es: {
    experiences: {
      "fundamentia": {
        "title": "Backend Software Engineer",
        "company_name": "Fundamentia",
        "date": "Marzo 2025 - Agosto 2026",
        "location": "Elche/Elx, Comunidad Valenciana, España · Híbrido",
        "groups": [
          {
            "name": "PrivacyShield",
            "kind": "Anonimización de documentos con IA",
            "metrics": ["F1 99%", "20+ entidades"],
            "items": [
              "Único backend: microservicios y APIs REST (Java, Spring Boot, Kafka, MySQL).",
              "LLMs con Spring AI y Azure AI Foundry para detectar más de 20 tipos de entidad.",
              "Fine-tuning de modelos NER (PyTorch, Hugging Face) hasta F1 90%; caché para abaratar la inferencia."
            ]
          },
          {
            "name": "SimplÿData",
            "kind": "Procesado de documentos para banca",
            "metrics": ["En producción"],
            "items": [
              "Microservicios Java en producción en los principales bancos de España.",
              "LLMs open-source (Qwen, Gemma) servidos con vLLM para extraer datos."
            ]
          },
          {
            "name": "RPA documental",
            "kind": "Automatización de trámites",
            "metrics": ["~400 docs/mes", "~100 h ahorradas"],
            "items": [
              "Java y bots en Node.js (Selenium, Puppeteer) que rellenan solos los trámites web."
            ]
          }
        ]
      },
      "altia": {
        "title": "Backend & Infrastructure Engineer",
        "company_name": "Altia",
        "date": "Septiembre 2024 - Marzo 2025",
        "location": "Alicante, Comunidad Valenciana, España · Híbrido",
        "groups": [
          {
            "name": "HUNTERS",
            "kind": "Intranet corporativa",
            "metrics": ["85% cobertura", "L3"],
            "items": [
              "Microservicios y APIs REST con Java, Spring Boot y Spring Cloud.",
              "PostgreSQL y Oracle: diseño de esquemas y optimización de consultas.",
              "Docker y Kubernetes; CI/CD con Jenkins, Harbor y Argo CD.",
              "Tests con JUnit y Mockito · incidencias L3 · BPM con Camunda."
            ]
          }
        ]
      }
    },
    projects: {
      connect4: {
        name: "IA Conecta Cuatro",
        blurb: "IA que juega al Conecta 4.",
        bullets: ["MinMax con poda Alfa-Beta", "Búsqueda adversaria clásica"],
        description:
          "Algoritmo de inteligencia artificial que juega al Conecta 4 mediante técnicas clásicas de búsqueda adversaria. Su motor de decisión se basa en el algoritmo MinMax optimizado con poda Alfa-Beta.",
      },
      starwars: {
        name: "StarWars APP",
        blurb: "Enciclopedia móvil del universo Star Wars.",
        bullets: ["Ionic + AngularJS", "Datos desde una API REST", "Personajes, planetas, naves y películas"],
        description:
          "Aplicación desarrollada con Ionic Framework y AngularJS que actúa como una enciclopedia interactiva del universo de Star Wars. Usa una API REST externa para obtener datos de personajes, planetas, naves y películas, presentados en una interfaz móvil.",
      },
      autobnb: {
        name: "AutoBnB",
        blurb: "Plataforma de alquiler de vehículos al estilo Airbnb (TFG, 9/10).",
        bullets: ["Java, Spring Boot e Hibernate", "Reserva por franjas horarias", "Precios dinámicos"],
        description:
          "Plataforma de alquiler de vehículos (TFG, 9/10): aplicación web full-stack al estilo de Airbnb desarrollada con Java, Spring Boot e Hibernate, con publicación, búsqueda y reserva por franjas horarias y precios dinámicos.",
      },
      mnist: {
        name: "Clasificador de dígitos MNIST",
        blurb: "Clasificador de dígitos manuscritos.",
        bullets: ["Redes neuronales sobre MNIST", "Varias arquitecturas comparadas", "Sistemas Inteligentes (UA)"],
        description:
          "Proyecto académico de la asignatura Sistemas Inteligentes que entrena y evalúa redes neuronales para clasificar dígitos manuscritos del dataset MNIST, incluyendo experimentos con varias arquitecturas para comparar y mejorar la precisión.",
      },
      backprop: {
        name: "Backpropagation desde cero",
        blurb: "Backpropagation implementada desde cero.",
        bullets: ["Perceptrón multicapa", "Propagación hacia delante", "Ejemplos resueltos"],
        description:
          "Proyecto que implementa un perceptrón multicapa y su fase de propagación hacia delante desde cero, con ejemplos resueltos que explican cómo el algoritmo de backpropagation actualiza los pesos durante el aprendizaje supervisado.",
      },
      imgtwin: {
        name: "ImgTwin",
        blurb: "Detecta imágenes duplicadas por similitud.",
        bullets: ["Embeddings con MobileNet (TensorFlow)", "Compresión PCA e índice FAISS", "Interfaz para revisar y borrar"],
        description:
          "Herramienta de detección de imágenes duplicadas: extrae embeddings de imágenes con MobileNet (TensorFlow), los comprime con PCA y los indexa con FAISS para buscar similitudes rápidamente. Incluye una interfaz para revisar y eliminar las coincidencias.",
      },
    },
    freelance: {
      esencia: {
        name: "ESENCIA",
        client: "Centro de bienestar · Maite Pomares Agulló",
        description:
          "Web oficial de un centro de bienestar y belleza: catálogo de servicios, FAQs, formulario de contacto y llamada directa a la reserva.",
      },
      anabelperez: {
        name: "Anabel Pérez Lara",
        client: "Portfolio personal",
        description:
          "Portfolio bilingüe (ES/EN) donde recoge sus trabajos universitarios y profesionales. Desarrollado en React y desplegado en Vercel, con diseño tipográfico, animaciones suaves y totalmente responsive.",
      },
    },
    certificados: {
      aifluency: {
        name: "AI Fluency: Framework & Foundations",
        description:
          "Acredita la capacidad de colaborar con sistemas de IA de forma eficaz, eficiente, ética y segura, siguiendo el marco AI Fluency de Anthropic.",
      },
      js: {
        name: "JavaScript",
        description:
          "Acredita las habilidades para implementar estrategias de programación fundamentales en JavaScript, conforme a los estándares y buenas prácticas de la industria.",
      },
      jenkins: {
        name: "Jenkins",
        description:
          "Valida las habilidades en la configuración y administración de Jenkins, una herramienta de integración y entrega continua (CI/CD), para automatizar los procesos de desarrollo y despliegue.",
      },
      cloud: { name: "Cloud Computing" },
    },
    educacion: {
      ua: {
        institution: "Universidad de Alicante",
        degree: "Grado en Ingeniería Informática",
        date: "2020 - 2024",
        details: "TFG: 9/10",
      },
    },
    idiomas: {
      spanish: { name: "Español", level: "Nativo" },
      english: { name: "Inglés", level: "B1" },
      valenciano: { name: "Valenciano", level: "C1" },
    },
    skills: {
      languages: { category: "Lenguajes" },
      backend: {
        category: "Backend",
        skills: ["Spring Boot", "Spring Cloud", "Spring Security", "Hibernate", "Camunda (BPM)", "APIs REST", "Microservicios"],
      },
      data: { category: "Datos y mensajería" },
      ai: { category: "IA y LLMs" },
      devops: { category: "DevOps, pruebas y RPA" },
    },
    demos: {
      ner: {
        title: "NER y anonimización en vivo",
        shortTitle: "Anonimizador",
        concept:
          "Una versión en miniatura del pipeline de NER y anonimización que construí para PrivacyShield. Escribe el texto que quieras y observa cómo se anonimizan las entidades.",
        ui: {
          sampleText:
            "Por favor, contacta con María García en maria.garcia@example.com o llama al 612 345 678. Su DNI es 12345678Z y nació el 14/03/1990. IBAN: ES91 2100 0418 4502 0005 1332.",
          legend: {
            person: "Persona",
            email: "Email",
            date: "Fecha",
            dni: "Nº de identificación",
            phone: "Teléfono",
            iban: "IBAN",
          },
          outputLabel: "SALIDA",
          detectLabel: "Detectar",
          anonymizeLabel: "Anonimizar",
          placeholder: "Escribe o pega texto con datos personales…",
        },
      },
      tokenizer: {
        title: "Tokenizador en vivo",
        shortTitle: "Tokenizador",
        concept:
          "Escribe lo que quieras y observa cómo se divide en tokens, tal y como lo vería un LLM. Cambia entre segmentación por palabra, subpalabra y carácter para ver cómo la misma frase se convierte en un número de tokens - y un coste - muy distinto.",
        ui: {
          sampleText: "Los ingenieros backend afinan transformers para anonimizar datos personales.",
          modeLabels: { word: "Palabra", subword: "Subpalabra", char: "Carácter" },
          outputLabel: "SALIDA",
          tokensLabel: "Tokens",
          costLabel: "Coste est.",
        },
      },
    },
  },
};
