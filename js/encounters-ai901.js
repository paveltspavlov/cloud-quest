/* Generated from _src/ — edit the Python sources and run _src/build_data.py */
window.CloudQuestData = window.CloudQuestData || {};
window.CloudQuestData.encounters = window.CloudQuestData.encounters || {};
window.CloudQuestData.encounters["ai901"] = [
  {
    "id": "fy-01",
    "title": "Fairness in a Foundry app",
    "skill": "Describe considerations for fairness in an AI solution",
    "type": "scenario",
    "prompt": "You are planning a workshop-registration assistant that helps decide who gets a limited seat. Which fairness practice belongs in the design from the start?",
    "options": [
      {
        "id": "a",
        "text": "Skip any test for group differences, because a generative model is automatically fair"
      },
      {
        "id": "b",
        "text": "Define what a fair outcome means, test results across relevant groups, and keep a human decision on borderline or high-impact cases"
      },
      {
        "id": "c",
        "text": "Hide the criteria from everyone, including the organisers"
      },
      {
        "id": "d",
        "text": "Fairness applies only to image models, never to text assistants"
      }
    ],
    "answer": "b",
    "explanation": "Fairness is not a default property of a model. You have to state what 'fair' means for the decision, measure how the system behaves for different groups, and avoid handing a high-impact yes/no to a model alone. Document the limits in language that staff and participants can understand.",
    "learn": {
      "title": "Responsible AI principles in Azure",
      "url": "https://learn.microsoft.com/en-us/azure/machine-learning/concept-responsible-ai"
    },
    "flavor": "The Foundry of Minds only keeps tools that can be examined, not just admired.",
    "technical": false
  },
  {
    "id": "fy-02",
    "title": "Reliability and safety on the job",
    "skill": "Describe considerations for reliability and safety",
    "type": "mc",
    "prompt": "Which practice best supports reliability and safety in an AI solution?",
    "options": [
      {
        "id": "a",
        "text": "Test the system on realistic cases, define what should happen when it is unsure or wrong, and keep it away from actions that could cause harm if it fails"
      },
      {
        "id": "b",
        "text": "Ship the first draft of a prompt to production with no tests, then raise temperature until answers sound sure"
      },
      {
        "id": "c",
        "text": "Reliability means the model must never be turned off, even during an incident"
      },
      {
        "id": "d",
        "text": "Safety is complete as soon as you add a logo to the chat window"
      }
    ],
    "answer": "a",
    "explanation": "Reliability and safety are about the system doing what you intend and failing without causing harm. That takes evaluation, monitoring, and a clear fallback — for example 'I do not know, please ask a person' instead of inventing a procedure. Confidence in the wording is not a safety control.",
    "learn": {
      "title": "Responsible AI principles in Azure",
      "url": "https://learn.microsoft.com/en-us/azure/machine-learning/concept-responsible-ai"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-03",
    "title": "Privacy and security of prompts",
    "skill": "Describe considerations for privacy and security",
    "type": "mc",
    "prompt": "A developer wants to paste real customer emails, including names and account numbers, into a public playground to 'see if the model is good.' What is the responsible response?",
    "options": [
      {
        "id": "a",
        "text": "This is fine in every public playground, because models immediately forget all input"
      },
      {
        "id": "b",
        "text": "Do not put personal or confidential data into a tool that is not approved for that data; use a governed environment and minimise what you send"
      },
      {
        "id": "c",
        "text": "Privacy and security never apply to generative AI"
      },
      {
        "id": "d",
        "text": "Account numbers are not personal data if they are pasted in uppercase"
      }
    ],
    "answer": "b",
    "explanation": "Privacy and security cover how inputs, outputs, and logs are handled. A playground or an unapproved tool may store prompts. Use a service and project that your organisation has approved, send the least data you can, and keep secrets out of prompts. Access to the endpoint itself should also be controlled.",
    "learn": {
      "title": "Responsible AI principles in Azure",
      "url": "https://learn.microsoft.com/en-us/azure/machine-learning/concept-responsible-ai"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-04",
    "title": "Inclusiveness in voice and text",
    "skill": "Describe considerations for inclusiveness",
    "type": "scenario",
    "prompt": "You plan a voice-only workshop helper. Several expected users are hard of hearing or speak a language the speech model was barely tested on. What should you do?",
    "options": [
      {
        "id": "a",
        "text": "Ship voice-only anyway, because inclusiveness is optional decoration"
      },
      {
        "id": "b",
        "text": "Offer a text alternative, test with more languages and accents, and do not treat the first demo language as the only user"
      },
      {
        "id": "c",
        "text": "Inclusiveness is satisfied if the interface uses more than one shade of blue"
      },
      {
        "id": "d",
        "text": "Block all users who do not match the demo speaker"
      }
    ],
    "answer": "b",
    "explanation": "Inclusiveness means people can actually use the system. A voice interface needs a text path for people who cannot hear or speak in the supported way, and speech models need testing beyond a single accent. Design for the people in the room, not only for the people in the first recording.",
    "learn": {
      "title": "Responsible AI principles in Azure",
      "url": "https://learn.microsoft.com/en-us/azure/machine-learning/concept-responsible-ai"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-05",
    "title": "Transparency with participants",
    "skill": "Describe considerations for transparency",
    "type": "tf",
    "prompt": "If workshop participants interact with an AI assistant, transparency includes telling them that they are using AI, and explaining in plain language what the assistant can and cannot do.",
    "options": [
      {
        "id": "true",
        "text": "True"
      },
      {
        "id": "false",
        "text": "False"
      }
    ],
    "answer": "true",
    "explanation": "Transparency is about honest disclosure and understandable limits — not about hiding a model behind a fake human name. You should also be able to explain, at a high level, what data the system uses. Formal model cards or documentation help, but a clear sentence in the user interface is part of the same principle.",
    "learn": {
      "title": "Responsible AI principles in Azure",
      "url": "https://learn.microsoft.com/en-us/azure/machine-learning/concept-responsible-ai"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-06",
    "title": "Accountability stays with you",
    "skill": "Describe considerations for accountability",
    "type": "mc",
    "prompt": "After you deploy a Foundry agent that emails applicants, a wrong email is sent. Who is accountable?",
    "options": [
      {
        "id": "a",
        "text": "Only the model vendor, in every case, with no role for the deploying team"
      },
      {
        "id": "b",
        "text": "The organization and people who built, configured, approved, and ran the agent — they must be able to investigate, correct, and prevent a repeat"
      },
      {
        "id": "c",
        "text": "The applicant, for reading the email"
      },
      {
        "id": "d",
        "text": "Accountability ends as soon as any AI component is used"
      }
    ],
    "answer": "b",
    "explanation": "Accountability cannot be delegated to 'the AI.' If you deploy an agent that takes actions, you need an owner, logs, and a way to fix mistakes. The vendor is responsible for the platform it provides, but not for the way you use it in your process.",
    "learn": {
      "title": "Responsible AI principles in Azure",
      "url": "https://learn.microsoft.com/en-us/azure/machine-learning/concept-responsible-ai"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-07",
    "title": "How a generative model writes",
    "skill": "Describe how generative AI models work",
    "type": "mc",
    "prompt": "At a high level, how does a typical large language model generate a reply?",
    "options": [
      {
        "id": "a",
        "text": "It looks up a single stored document and copies it word for word, always"
      },
      {
        "id": "b",
        "text": "It predicts the next token (a short piece of text) again and again, based on the prompt and what it has already written, using patterns learned in training"
      },
      {
        "id": "c",
        "text": "It queries a guaranteed legal database of every fact, then prints the row"
      },
      {
        "id": "d",
        "text": "It waits for a human typist in a datacenter to dictate each sentence"
      }
    ],
    "answer": "b",
    "explanation": "A generative language model is a next-token predictor. Training taught it statistical patterns in text; it is not looking up a certified fact sheet unless you add a tool or a retrieval step. That is why it can sound fluent while being wrong, and why grounding and review matter.",
    "learn": {
      "title": "Introduction to generative AI and agents",
      "url": "https://learn.microsoft.com/en-us/training/modules/fundamentals-generative-ai/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-08",
    "title": "Pick a model that fits the job",
    "skill": "Identify an appropriate AI model, based on capabilities",
    "type": "scenario",
    "prompt": "You need to generate a short promotional image from a text description, and separately transcribe a spoken welcome message to text. Which pairing is the most appropriate?",
    "options": [
      {
        "id": "a",
        "text": "An image-generation model for the poster, and a speech-to-text (speech recognition) model for the welcome message"
      },
      {
        "id": "b",
        "text": "A speech-to-text model for the poster, and an image-generation model for the spoken message"
      },
      {
        "id": "c",
        "text": "A single sentiment-analysis model for both tasks, because it outputs labels"
      },
      {
        "id": "d",
        "text": "No model can do either task, so you must invent a new cloud region first"
      }
    ],
    "answer": "a",
    "explanation": "Choose a model by the capability you need: image generation for a new picture, speech recognition for audio-to-text, a language or multimodal model for chat, and so on. A capable general model is not automatically the best or cheapest tool for every job.",
    "learn": {
      "title": "Get started with generative AI and agents in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-generative-ai-and-agents/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-09",
    "title": "Deployment and settings",
    "skill": "Identify appropriate model deployment options and configuration parameters",
    "type": "mc",
    "prompt": "In Microsoft Foundry, you typically deploy a model to an endpoint and then set generation parameters. Which statement is accurate?",
    "options": [
      {
        "id": "a",
        "text": "Deploying a model makes it available to call (for example from the playground or an SDK). Parameters such as temperature and a maximum token limit change how answers are generated, not whether the model becomes factually guaranteed."
      },
      {
        "id": "b",
        "text": "Configuration parameters replace the need to deploy a model at all"
      },
      {
        "id": "c",
        "text": "Temperature is a billing currency, and max tokens is a type of virtual network"
      },
      {
        "id": "d",
        "text": "Once a model is deployed, no client or prompt can call it"
      }
    ],
    "answer": "a",
    "explanation": "A deployment is the hosted, callable instance of a model in your project. You then configure how it generates — for example temperature (variety) and maximum tokens (length budget). Those settings do not turn the model into a verified knowledge base. Treat deployments as resources: they have access controls and costs.",
    "learn": {
      "title": "Get started with generative AI and agents in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-generative-ai-and-agents/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-10",
    "title": "Name the workload",
    "skill": "Identify scenarios for common AI workloads",
    "type": "match",
    "prompt": "Match each scenario with the AI workload it best represents.",
    "options": {
      "left": [
        {
          "id": "g",
          "text": "Draft a first version of a workshop agenda from a bullet list"
        },
        {
          "id": "a",
          "text": "An assistant that checks a calendar tool and books a room"
        },
        {
          "id": "t",
          "text": "Detect names and the overall tone in written feedback"
        },
        {
          "id": "s",
          "text": "Turn a spoken question into text, or read an answer aloud"
        },
        {
          "id": "v",
          "text": "Identify objects in a photo of a classroom"
        },
        {
          "id": "e",
          "text": "Pull invoice numbers and totals from a scanned form"
        }
      ],
      "right": [
        {
          "id": "w1",
          "text": "Computer vision"
        },
        {
          "id": "w2",
          "text": "Information extraction"
        },
        {
          "id": "w3",
          "text": "Generative AI"
        },
        {
          "id": "w4",
          "text": "Speech"
        },
        {
          "id": "w5",
          "text": "Text analysis"
        },
        {
          "id": "w6",
          "text": "Agentic AI"
        }
      ]
    },
    "answer": {
      "g": "w3",
      "a": "w6",
      "t": "w5",
      "s": "w4",
      "v": "w1",
      "e": "w2"
    },
    "explanation": "AI-901 groups common workloads as generative and agentic AI, text analysis, speech, computer vision, and information extraction. Real products often combine them — for example an agent that extracts fields and then writes a summary — but you should still be able to name the core workload.",
    "learn": {
      "title": "Get started with AI in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-ai-in-azure/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-11",
    "title": "Four ways to read a paragraph",
    "skill": "Describe common text analysis techniques",
    "type": "mc",
    "prompt": "You have a batch of written course reviews. Which technique is for getting a short restatement of each review, and which is for labelling whether a review feels positive or negative?",
    "options": [
      {
        "id": "a",
        "text": "Summarization for the short restatement; sentiment analysis for the positive/negative label"
      },
      {
        "id": "b",
        "text": "Entity detection for the short restatement; speech synthesis for the positive/negative label"
      },
      {
        "id": "c",
        "text": "Keyword extraction is the only technique that can do both, and it always produces a legal contract"
      },
      {
        "id": "d",
        "text": "These techniques apply only to images, not to text"
      }
    ],
    "answer": "a",
    "explanation": "Summarization shortens a text. Sentiment analysis estimates attitude (positive, negative, mixed, or similar labels). Keyword extraction pulls notable phrases, and entity detection finds named things such as people or places. You can run these with Azure Language in Foundry Tools or, in some cases, with a general language model — then you should sample the results.",
    "learn": {
      "title": "Get started with text analysis in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-text-analysis-azure/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-12",
    "title": "Speech recognition and synthesis",
    "skill": "Identify features and capabilities of speech recognition and speech synthesis",
    "type": "mc",
    "prompt": "Which statement about Azure Speech in Foundry Tools is accurate?",
    "options": [
      {
        "id": "a",
        "text": "Speech recognition converts spoken audio to text; speech synthesis converts text to spoken audio. Both are features of Azure Speech."
      },
      {
        "id": "b",
        "text": "Speech recognition paints objects in a photo; speech synthesis extracts tables from PDFs"
      },
      {
        "id": "c",
        "text": "Azure Speech can only play a fixed recorded jingle, and cannot transcribe"
      },
      {
        "id": "d",
        "text": "Speech synthesis is a storage redundancy option"
      }
    ],
    "answer": "a",
    "explanation": "Azure Speech in Foundry Tools covers speech-to-text and text-to-speech (and related speech features). Recognition accuracy depends on audio quality, language, and accent. Synthesis quality depends on the selected voice and the text you give it. For a spoken assistant, you often combine both directions.",
    "learn": {
      "title": "Get started with speech in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-speech-azure/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-13",
    "title": "Seeing and painting",
    "skill": "Identify features and capabilities of computer vision and image-generation models",
    "type": "mc",
    "prompt": "What is the difference between a computer-vision analysis model and an image-generation model?",
    "options": [
      {
        "id": "a",
        "text": "A vision analysis model interprets existing images (for example captions, objects, or text in the picture); an image-generation model creates new images from a prompt or other input"
      },
      {
        "id": "b",
        "text": "They are two names for speech synthesis"
      },
      {
        "id": "c",
        "text": "Image generation can only delete images, and vision analysis can only send email"
      },
      {
        "id": "d",
        "text": "Neither kind of model can accept an image as input under any circumstances"
      }
    ],
    "answer": "a",
    "explanation": "Analysis looks at an image you already have. Generation produces a new image. Multimodal models can also accept an image and a text question together — 'what is on this whiteboard?' — which is still analysis, not the same as drawing a new poster. Video-generation models exist as a related generative capability.",
    "learn": {
      "title": "Get started with computer vision in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-vision-azure/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-14",
    "title": "Extraction across formats",
    "skill": "Identify techniques to extract information from text, images, audio, and videos",
    "type": "mc",
    "prompt": "A team has invoices as PDFs, photos of whiteboards, and recorded meetings, and they want structured fields (dates, amounts, action items) rather than a free-form chat. Which approach matches that goal?",
    "options": [
      {
        "id": "a",
        "text": "Information extraction, for example with Azure Content Understanding in Foundry Tools, which is designed to pull structured data from documents, images, audio, and video"
      },
      {
        "id": "b",
        "text": "A resource lock, which extracts fields whenever you apply CanNotDelete"
      },
      {
        "id": "c",
        "text": "Azure Virtual Desktop, which is an information-extraction model"
      },
      {
        "id": "d",
        "text": "There is no Azure capability for this, so the only option is to retype every file"
      }
    ],
    "answer": "a",
    "explanation": "Information extraction turns unstructured or semi-structured content into fields you can store or process. Azure Content Understanding in Foundry Tools is the service the AI-901 skills list names for documents, forms, images, audio, and video. A general chat model might draft an extract, but a dedicated extraction flow is the more direct, testable fit.",
    "learn": {
      "title": "Get started with AI-powered information extraction in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-information-extraction/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-15",
    "title": "System prompt, user prompt",
    "skill": "Create effective system and user prompts for generative AI models",
    "type": "scenario",
    "prompt": "You are writing prompts for a helper that must answer only from a supplied workshop FAQ and must say when it does not know. Where should that standing rule live, and what should the user prompt contain?",
    "options": [
      {
        "id": "a",
        "text": "Put the standing rule in the system prompt (instructions); put the person's actual question, and any extra details they provide, in the user prompt"
      },
      {
        "id": "b",
        "text": "Put the standing rule only in a user prompt from last week, and leave the system prompt empty forever"
      },
      {
        "id": "c",
        "text": "System prompts can only hold images, so rules are not allowed"
      },
      {
        "id": "d",
        "text": "Effective prompts are always one word long"
      }
    ],
    "answer": "a",
    "explanation": "The system prompt is the standing brief: role, limits, citation rules, tone. The user prompt is the current request. Effective prompts are specific, include the constraints that matter, and are tested. Even a careful system prompt cannot guarantee the model will obey every time, so you still evaluate replies.",
    "learn": {
      "title": "Get started with generative AI and agents in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-generative-ai-and-agents/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-16",
    "title": "Deploy and try it in the portal",
    "skill": "Deploy a model and interact with it in the Foundry portal",
    "type": "mc",
    "prompt": "You want to try a generative model in Microsoft Foundry without writing an application first. What is the usual path?",
    "options": [
      {
        "id": "a",
        "text": "Create a project, deploy a model, and use the Foundry portal playground (or chat experience) to send prompts and inspect replies"
      },
      {
        "id": "b",
        "text": "Mail a USB drive to a datacenter and wait for a printed reply"
      },
      {
        "id": "c",
        "text": "The Foundry portal can list models but can never send a prompt"
      },
      {
        "id": "d",
        "text": "You must first create an Azure Virtual Desktop pool; Foundry cannot run without it"
      }
    ],
    "answer": "a",
    "explanation": "The Foundry portal is the graphical starting point: you work in a project, deploy a model, and talk to it in the playground before you write any code. This is the right place to test prompts and settings. An SDK or API client comes later, when you want the same model inside an application.",
    "learn": {
      "title": "Get started with generative AI and agents in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-generative-ai-and-agents/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-17",
    "title": "A small chat client",
    "skill": "Create a lightweight chat client application by using the Foundry SDK",
    "type": "mc",
    "prompt": "At a conceptual level, what does a lightweight chat client using the Foundry SDK need to do?",
    "options": [
      {
        "id": "a",
        "text": "Authenticate to your Azure / Foundry resource, point at a deployed model, send messages (including system and user turns), and display the model's reply"
      },
      {
        "id": "b",
        "text": "Replace Microsoft Entra ID with a handwritten password file on a public website"
      },
      {
        "id": "c",
        "text": "The Foundry SDK can only draw maps, and cannot send a chat message"
      },
      {
        "id": "d",
        "text": "A chat client must be written as an ARM template and cannot use Python"
      }
    ],
    "answer": "a",
    "explanation": "This is more technical, but the idea is simple. The SDK is how your code calls a deployed model: you sign in with a supported credential, select the deployment, send a message list, and read the completion. You still have to protect credentials, handle errors, and avoid putting secrets in source control. Python is a common choice for AI-901-style samples, not a unique requirement of the SDK idea.",
    "learn": {
      "title": "Get started with generative AI and agents in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-generative-ai-and-agents/"
    },
    "flavor": "",
    "technical": true
  },
  {
    "id": "fy-18",
    "title": "A single agent in the portal",
    "skill": "Create and test a single-agent solution in the Foundry portal",
    "type": "mc",
    "prompt": "What is a single-agent solution in the Foundry portal, at a beginner level?",
    "options": [
      {
        "id": "a",
        "text": "You configure one agent with instructions, a model, and any tools it may use, then you test conversations in the portal before you hook it to an app"
      },
      {
        "id": "b",
        "text": "An agent is a resource lock with a different name"
      },
      {
        "id": "c",
        "text": "A single-agent solution means twenty unrelated models talking at once with no instructions"
      },
      {
        "id": "d",
        "text": "Agents can be created only by mailing a printed form to Microsoft"
      }
    ],
    "answer": "a",
    "explanation": "In Foundry you can define an agent in the portal: instructions (its brief), the model it uses, and tools it is allowed to call. You test it in the portal's playground-style experience. Start with one agent and a narrow goal. Wider multi-agent designs are a later step and are easier to get wrong.",
    "learn": {
      "title": "Get started with generative AI and agents in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-generative-ai-and-agents/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-19",
    "title": "A client for an agent",
    "skill": "Create a lightweight client application for an agent",
    "type": "mc",
    "prompt": "How does a lightweight client application for a Foundry agent typically differ from a plain chat-completions client?",
    "options": [
      {
        "id": "a",
        "text": "The client calls the agent endpoint (or SDK methods for agents), so the agent can run its instructions and tools; you are not re-implementing all of that tool-calling logic yourself in the first version"
      },
      {
        "id": "b",
        "text": "There is no difference, because agents cannot be called from code"
      },
      {
        "id": "c",
        "text": "A client for an agent must be installed in a hypervisor, and cannot run on a laptop"
      },
      {
        "id": "d",
        "text": "Agent clients can only send images, never text"
      }
    ],
    "answer": "a",
    "explanation": "This is a more technical idea. Once an agent exists in Foundry, your application talks to that agent rather than only to a raw model deployment. The platform applies the agent's instructions and tools. Your client still authenticates, sends the user message, and handles the response — including cases where the agent needs another step or returns an error.",
    "learn": {
      "title": "Get started with generative AI and agents in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-generative-ai-and-agents/"
    },
    "flavor": "",
    "technical": true
  },
  {
    "id": "fy-20",
    "title": "A small text-analysis app",
    "skill": "Build a lightweight application that includes text analysis",
    "type": "scenario",
    "prompt": "You want a tiny Python app that reads workshop feedback and returns sentiment and key phrases. In the Foundry / Azure AI world, what is a sound beginner design?",
    "options": [
      {
        "id": "a",
        "text": "Call a text-analysis capability (for example Azure Language in Foundry Tools, or a suitable deployed language model) from your app, then display or store the structured results"
      },
      {
        "id": "b",
        "text": "Email every comment to a random mailbox and hope for a reply"
      },
      {
        "id": "c",
        "text": "Text analysis can only be done by hand in a spreadsheet, never from an application"
      },
      {
        "id": "d",
        "text": "Build the app as a virtual network peering, which returns sentiment automatically"
      }
    ],
    "answer": "a",
    "explanation": "This is more technical, but the pattern is: provision the service or model, authenticate, send the text, and read a structured result (labels, phrases, scores). Azure Language in Foundry Tools is built for these tasks. A general generative model can attempt them too, but a dedicated language service is often easier to evaluate. Check a sample of outputs before you trust a dashboard.",
    "learn": {
      "title": "Get started with text analysis in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-text-analysis-azure/"
    },
    "flavor": "",
    "technical": true
  },
  {
    "id": "fy-21",
    "title": "Talking to a multimodal model",
    "skill": "Respond to spoken prompts by using a deployed multimodal model",
    "type": "mc",
    "prompt": "You want users to speak a question and get a spoken or text answer from a deployed multimodal model. What has to happen, conceptually?",
    "options": [
      {
        "id": "a",
        "text": "The spoken audio must be made available to the model (directly, if it accepts audio, or after speech-to-text), and the model's reply may be shown as text or turned back into speech"
      },
      {
        "id": "b",
        "text": "Multimodal models can only read PDFs, never audio"
      },
      {
        "id": "c",
        "text": "Spoken prompts are processed by Azure Policy, which is a speech service"
      },
      {
        "id": "d",
        "text": "You must print the audio as a barcode and upload a photo of the printer"
      }
    ],
    "answer": "a",
    "explanation": "A multimodal model can take more than one kind of input. Some deployments accept audio directly; otherwise you transcribe first with a speech service and then send the text. The reply can stay as text or be synthesised as speech. Either path still needs a deployed model, permissions, and a check on the answer.",
    "learn": {
      "title": "Get started with speech in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-speech-azure/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-22",
    "title": "Azure Speech in a small app",
    "skill": "Build a lightweight application by using Azure Speech in Foundry Tools",
    "type": "mc",
    "prompt": "At a conceptual level, what does a lightweight app that uses Azure Speech in Foundry Tools do?",
    "options": [
      {
        "id": "a",
        "text": "It authenticates to a Speech resource, then calls recognition to get text from audio and/or synthesis to get audio from text"
      },
      {
        "id": "b",
        "text": "It must be compiled into the Azure portal and cannot run locally"
      },
      {
        "id": "c",
        "text": "Azure Speech in Foundry Tools only stores blobs, and has no speech features"
      },
      {
        "id": "d",
        "text": "The app has to train a new speech model from scratch on every request"
      }
    ],
    "answer": "a",
    "explanation": "This is more technical, but the moving parts are few: a Speech resource (or the equivalent in Foundry Tools), credentials, audio in or text in, and the other modality out. You do not train a new base model for a simple transcribe-or-read app. You do need to handle microphone or file input, language settings, and errors.",
    "learn": {
      "title": "Get started with speech in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-speech-azure/"
    },
    "flavor": "",
    "technical": true
  },
  {
    "id": "fy-23",
    "title": "An image in the prompt",
    "skill": "Interpret visual input in prompts by using a deployed multimodal model",
    "type": "scenario",
    "prompt": "A teacher photographs a whiteboard and asks, 'List the three action items.' You have a deployed multimodal model. What should you send it?",
    "options": [
      {
        "id": "a",
        "text": "The image plus a clear text instruction to list the action items; then you check the list against the photo"
      },
      {
        "id": "b",
        "text": "Only a blank text prompt, because multimodal models ignore images"
      },
      {
        "id": "c",
        "text": "The photo as a ZIP of ARM templates"
      },
      {
        "id": "d",
        "text": "Nothing, because visual input is not a Foundry capability"
      }
    ],
    "answer": "a",
    "explanation": "A multimodal model can take an image and a text instruction in the same prompt. Be specific about the output you want ('list three action items'). Then verify: handwriting and glare cause mistakes, and a fluent list can still miss a line or invent one.",
    "learn": {
      "title": "Get started with computer vision in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-vision-azure/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-24",
    "title": "New pictures from a prompt",
    "skill": "Create new visual outputs by using generative models",
    "type": "mc",
    "prompt": "You need a simple illustration for a workshop slide from a text description. Which capability is the right one?",
    "options": [
      {
        "id": "a",
        "text": "An image-generation (generative vision) model that creates a new image from your prompt"
      },
      {
        "id": "b",
        "text": "Speech-to-text, which always returns a photograph"
      },
      {
        "id": "c",
        "text": "Azure Service Health, which draws slide art for every incident"
      },
      {
        "id": "d",
        "text": "Sentiment analysis, which outputs a raster image of a face"
      }
    ],
    "answer": "a",
    "explanation": "Image-generation models create new visual content from a prompt (and sometimes from a reference image). You still review the result for errors, unexpected text in the picture, and whether you have the right to use the output in your setting. This is generation, not analysis of a photo you already have.",
    "learn": {
      "title": "Get started with computer vision in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-vision-azure/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-25",
    "title": "A small vision app",
    "skill": "Build a lightweight application that includes vision capabilities",
    "type": "mc",
    "prompt": "Conceptually, what does a lightweight application with vision capabilities do in Foundry?",
    "options": [
      {
        "id": "a",
        "text": "It sends images (and usually a text instruction) to a deployed vision or multimodal model, then presents the analysis or the generated image to the user"
      },
      {
        "id": "b",
        "text": "It can only analyse images if they are first converted into management groups"
      },
      {
        "id": "c",
        "text": "Vision apps are not allowed to use authentication"
      },
      {
        "id": "d",
        "text": "A vision app must run only on a printed postcard"
      }
    ],
    "answer": "a",
    "explanation": "This is more technical, but the application pattern is the same as other Foundry clients: authenticate, call a deployed model with image (and text) input, and handle the output — tags, captions, extracted text, or a generated image. Watch payload size, content safety filters, and the cost of each call.",
    "learn": {
      "title": "Get started with computer vision in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-vision-azure/"
    },
    "flavor": "",
    "technical": true
  },
  {
    "id": "fy-26",
    "title": "Forms and documents",
    "skill": "Extract information from documents and forms by using Azure Content Understanding",
    "type": "mc",
    "prompt": "Which service does the AI-901 skills list name for extracting information from documents and forms in Foundry Tools?",
    "options": [
      {
        "id": "a",
        "text": "Azure Content Understanding in Foundry Tools"
      },
      {
        "id": "b",
        "text": "Azure Virtual Machine Scale Sets"
      },
      {
        "id": "c",
        "text": "Azure ExpressRoute"
      },
      {
        "id": "d",
        "text": "The Azure pricing calculator"
      }
    ],
    "answer": "a",
    "explanation": "Azure Content Understanding in Foundry Tools is the named service for this extraction workload. You use it to pull structured fields from documents and forms, rather than reading each page by eye. You should still review a sample of extracted fields, especially on unusual layouts.",
    "learn": {
      "title": "Get started with AI-powered information extraction in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-information-extraction/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-27",
    "title": "Extraction is not only for PDFs",
    "skill": "Extract information from images, audio, and video with Content Understanding",
    "type": "multi",
    "prompt": "Besides documents and forms, which content types can Azure Content Understanding be used to extract information from, according to the AI-901 skills measured? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "Images"
      },
      {
        "id": "b",
        "text": "Audio"
      },
      {
        "id": "c",
        "text": "Video"
      },
      {
        "id": "d",
        "text": "Azure management group hierarchies, as a native file format"
      }
    ],
    "answer": [
      "a",
      "b",
      "c"
    ],
    "explanation": "The skills measured explicitly include extraction from images, audio, and video, as well as documents and forms. That is the point of a multimodal extraction service. A management group is an Azure scope, not a content file you pass to Content Understanding.",
    "learn": {
      "title": "Get started with AI-powered information extraction in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-information-extraction/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-28",
    "title": "A small extraction app",
    "skill": "Build a lightweight application with information extraction capabilities",
    "type": "mc",
    "prompt": "At a conceptual level, how would a lightweight application use Content Understanding?",
    "options": [
      {
        "id": "a",
        "text": "The app submits content to a Content Understanding analyzer, waits for the analysis to finish, and then reads the structured fields from the result"
      },
      {
        "id": "b",
        "text": "The app stores PDFs in Azure Advisor, which prints the fields on paper"
      },
      {
        "id": "c",
        "text": "Content Understanding can be used only from the Azure DNS blade"
      },
      {
        "id": "d",
        "text": "The app must re-implement image codecs by hand and cannot call a service"
      }
    ],
    "answer": "a",
    "explanation": "This is more technical. The usual flow is: choose or configure an analyzer, submit a file or URL, poll or wait for the operation, and parse the structured output. Your app should handle failures, empty fields, and review of low-confidence results rather than writing every value straight into a finance system.",
    "learn": {
      "title": "Get started with AI-powered information extraction in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-information-extraction/"
    },
    "flavor": "",
    "technical": true
  },
  {
    "id": "fy-29",
    "title": "Foundry, not a mystery box",
    "skill": "Get started with AI in Azure and Microsoft Foundry",
    "type": "mc",
    "prompt": "What is Microsoft Foundry, in the sense used by Exam AI-901?",
    "options": [
      {
        "id": "a",
        "text": "The Azure platform (portal, tools, models, and SDKs) you use to build AI apps and agents, including Foundry Tools for capabilities such as Speech and Content Understanding"
      },
      {
        "id": "b",
        "text": "A physical furnace used to smelt hard drives"
      },
      {
        "id": "c",
        "text": "A replacement name for Azure Virtual Desktop only"
      },
      {
        "id": "d",
        "text": "A type of blob access tier between Cool and Cold"
      }
    ],
    "answer": "a",
    "explanation": "AI-901 is built around Microsoft Foundry as the place where you deploy models, test prompts and agents, and build applications with the Foundry SDK and Foundry Tools. You should also know that this exam replaced AI-900 and expects conceptual knowledge plus beginner implementation skills, including familiarity with Azure resources and, for the coding parts, basic Python.",
    "learn": {
      "title": "Get started with AI in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-ai-in-azure/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-30",
    "title": "AI-901 is not AI-900",
    "skill": "Exam focus and audience",
    "type": "mc",
    "prompt": "How does Exam AI-901 differ most clearly from the retired Exam AI-900?",
    "options": [
      {
        "id": "a",
        "text": "AI-901 keeps responsible AI and AI concepts, and adds implementing solutions with Microsoft Foundry (apps, agents, and Foundry Tools). It expects some familiarity with Azure resources and basic Python. AI-900 was a more purely conceptual, pre-Foundry fundamentals exam."
      },
      {
        "id": "b",
        "text": "AI-901 is only about Windows desktop support, and AI-900 is only about networking cables"
      },
      {
        "id": "c",
        "text": "There is no difference except the number in the name"
      },
      {
        "id": "d",
        "text": "AI-901 removed responsible AI from the skills measured"
      }
    ],
    "answer": "a",
    "explanation": "Microsoft retired Exam AI-900 and now uses Exam AI-901 for the Azure AI Fundamentals certification. The new exam still tests AI concepts and responsible AI, but a majority of the score (55–60%) is implementing solutions with Microsoft Foundry. This unofficial quest covers those ideas at a beginner level; it is not the exam itself.",
    "learn": {
      "title": "AI-901 study guide (skills as of 15 April 2026)",
      "url": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-901"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-31",
    "title": "Grounding versus hoping",
    "skill": "Identify AI workloads and effective prompts",
    "type": "scenario",
    "prompt": "Your Foundry agent must answer questions about this week's workshop rooms. The room list changes often. What is the sound approach?",
    "options": [
      {
        "id": "a",
        "text": "Put the current room list in a tool, document, or retrieval source the agent can use, and tell it not to invent a room that is not in the list"
      },
      {
        "id": "b",
        "text": "Rely on a model that was trained last year, with no current list, because language models memorise every local timetable"
      },
      {
        "id": "c",
        "text": "Disable all logging so nobody can check a wrong room"
      },
      {
        "id": "d",
        "text": "Raise temperature to the maximum so room names become more creative"
      }
    ],
    "answer": "a",
    "explanation": "For facts that change, give the agent a current source — a file, a tool, or a retrieval index — and instruct it to use that source. This is the same grounding idea as RAG, applied to an agent. Creativity settings will not invent a trustworthy timetable. You should still test questions whose answers are 'that room is not on the list.'",
    "learn": {
      "title": "Introduction to retrieval-augmented generation concepts",
      "url": "https://learn.microsoft.com/en-us/training/modules/rag-fundamentals/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-32",
    "title": "A last check before you demo",
    "skill": "Responsible use when implementing Foundry solutions",
    "type": "multi",
    "prompt": "Before you demonstrate a Foundry assistant to a public workshop, which checks are worth doing? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "Try questions that should produce 'I do not know,' and confirm the assistant does not invent a source"
      },
      {
        "id": "b",
        "text": "Confirm that sample prompts do not include personal data or secrets"
      },
      {
        "id": "c",
        "text": "Tell the audience they are using an AI system, and that they should verify important facts"
      },
      {
        "id": "d",
        "text": "Disable all authentication so anyone on the internet can spend on your deployment without a log"
      }
    ],
    "answer": [
      "a",
      "b",
      "c"
    ],
    "explanation": "A public demo is a real deployment, even if it only lasts an afternoon. Test the failure cases, keep data out of prompts, and be transparent. Leaving an endpoint open is a security and cost problem, not a convenience. These habits matter as much as remembering the names of the tools.",
    "learn": {
      "title": "Responsible AI principles in Azure",
      "url": "https://learn.microsoft.com/en-us/azure/machine-learning/concept-responsible-ai"
    },
    "flavor": "",
    "technical": false
  }
];
