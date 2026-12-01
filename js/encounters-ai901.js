/* Generated from _src/ — edit the Python sources and run _src/build_data.py */
window.CloudQuestData = window.CloudQuestData || {};
window.CloudQuestData.encounters = window.CloudQuestData.encounters || {};
window.CloudQuestData.encounters["ai901"] = [
  {
    "id": "fy-01",
    "title": "The scholarship sieve",
    "skill": "Describe considerations for fairness in an AI solution",
    "type": "scenario",
    "prompt": "A guild uses an AI model to shortlist scholarship applicants. Reviewers notice that applicants from one town are ranked lower than equally qualified applicants elsewhere. Which responsible AI principle is most directly at risk?",
    "options": [
      {
        "id": "a",
        "text": "Transparency"
      },
      {
        "id": "b",
        "text": "Fairness"
      },
      {
        "id": "c",
        "text": "Reliability and safety"
      },
      {
        "id": "d",
        "text": "Inclusiveness"
      }
    ],
    "answer": "b",
    "explanation": "Fairness is about not producing discriminatory outcomes. Training data chosen by people can carry unconscious bias, so developers should minimise bias in the data and test results across groups. Inclusiveness is about not excluding users from using the system at all, which is a different concern.",
    "learn": {
      "title": "Introduction to AI concepts: Responsible AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/7-responsible-ai"
    },
    "flavor": "The Foundry of Minds only keeps tools that can be examined, not just admired.",
    "technical": false
  },
  {
    "id": "fy-02",
    "title": "The cautious golem",
    "skill": "Describe considerations for reliability and safety in an AI solution",
    "type": "scenario",
    "prompt": "A warehouse robot uses computer vision to pick up items. Sometimes it is unsure what an object is. Which design best reflects the reliability and safety principle?",
    "options": [
      {
        "id": "a",
        "text": "Always act on the top prediction, because pausing on low-confidence results slows the line too much"
      },
      {
        "id": "b",
        "text": "Hide the confidence score from operators, and log it only for monthly audit reports instead"
      },
      {
        "id": "c",
        "text": "Act only when the model's confidence is above a set threshold, and otherwise stop and ask for help"
      },
      {
        "id": "d",
        "text": "Retrain the model every hour so it can never be wrong"
      }
    ],
    "answer": "c",
    "explanation": "AI is probabilistic, not infallible. Reliability and safety means planning for wrong or uncertain outputs, for example by using confidence thresholds before acting in the physical world and falling back safely when confidence is low.",
    "learn": {
      "title": "Introduction to AI concepts: Responsible AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/7-responsible-ai"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-03",
    "title": "Faces at the gate",
    "skill": "Describe considerations for privacy and security in an AI solution",
    "type": "mc",
    "prompt": "A gate uses facial identification to grant temporary access to a secure area. Which practice best reflects privacy and security?",
    "options": [
      {
        "id": "a",
        "text": "Delete the temporary images once they are no longer needed, and restrict who can view them"
      },
      {
        "id": "b",
        "text": "Keep every image forever in case it is useful for future training"
      },
      {
        "id": "c",
        "text": "Let any operator browse the images to check the system is working"
      },
      {
        "id": "d",
        "text": "Publish the images so visitors can confirm they were recognised"
      }
    ],
    "answer": "a",
    "explanation": "Privacy and security means protecting personal data used by and around the model, and making sure the system cannot be used to reveal private details. Minimise retention, delete data when it is no longer required, and limit access to people who need it.",
    "learn": {
      "title": "Introduction to AI concepts: Responsible AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/7-responsible-ai"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-04",
    "title": "A voice for every traveller",
    "skill": "Describe considerations for inclusiveness in an AI solution",
    "type": "scenario",
    "prompt": "A city builds a speech-based help agent for its museum. Some visitors have hearing impairments. Which change best supports inclusiveness?",
    "options": [
      {
        "id": "a",
        "text": "Raise the speech volume for everyone"
      },
      {
        "id": "b",
        "text": "Generate text captions alongside spoken responses"
      },
      {
        "id": "c",
        "text": "Add a disclaimer that the agent is speech-only"
      },
      {
        "id": "d",
        "text": "Use a single voice so responses sound consistent"
      }
    ],
    "answer": "b",
    "explanation": "Inclusiveness asks that AI solutions do not exclude groups of users. A speech agent that also produces captions stays usable for people with a hearing impairment. Accessibility guidelines such as WCAG are worth checking when you add voice interfaces.",
    "learn": {
      "title": "Introduction to AI concepts: Responsible AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/7-responsible-ai"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-05",
    "title": "Say what you are",
    "skill": "Describe considerations for transparency in an AI solution",
    "type": "tf",
    "prompt": "A bank's loan-approval app uses AI. Under the transparency principle, the bank should tell applicants that AI is used and describe, at a suitable level, the kind of data the model was trained on, without revealing confidential details.",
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
    "explanation": "Transparency means people understand how a system works and what its limits are. Disclosing AI use and describing training data at a high level are examples. That does not require publishing confidential data or the model itself.",
    "learn": {
      "title": "Introduction to AI concepts: Responsible AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/7-responsible-ai"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-06",
    "title": "Who answers for the agent",
    "skill": "Describe considerations for accountability in an AI solution",
    "type": "mc",
    "prompt": "An agent built in Microsoft Foundry sends a customer an incorrect refund decision. Which statement reflects the accountability principle?",
    "options": [
      {
        "id": "a",
        "text": "The model provider alone is responsible, because it trained the model"
      },
      {
        "id": "b",
        "text": "No one is responsible, because AI outputs are probabilistic"
      },
      {
        "id": "c",
        "text": "The customer who received the decision is responsible, because they could have rejected the agent's output"
      },
      {
        "id": "d",
        "text": "The organisation that built and deployed the agent is accountable and should have a governance framework to investigate and correct it"
      }
    ],
    "answer": "d",
    "explanation": "The people and organisations that develop and deploy AI solutions are accountable for them. Learn recommends defining a governance framework so responsible AI principles are applied from design through operation, including how errors are investigated and fixed.",
    "learn": {
      "title": "Introduction to AI concepts: Responsible AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/7-responsible-ai"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-33",
    "title": "Six principles on the wall",
    "skill": "Describe principles of responsible AI",
    "type": "match",
    "prompt": "Match each scenario with the responsible AI principle it most clearly involves.",
    "options": {
      "left": [
        {
          "id": "f",
          "text": "Testing an admissions model so irrelevant demographic factors do not affect scores"
        },
        {
          "id": "r",
          "text": "Planning what happens when a model's prediction is wrong"
        },
        {
          "id": "p",
          "text": "Making sure a trained model cannot be used to reveal personal details from its training data"
        },
        {
          "id": "i",
          "text": "Making a solution usable by people with different abilities"
        },
        {
          "id": "t",
          "text": "Explaining to users how the system works and what its limits are"
        },
        {
          "id": "a",
          "text": "Defining who governs and answers for an AI system's behaviour"
        }
      ],
      "right": [
        {
          "id": "p1",
          "text": "Accountability"
        },
        {
          "id": "p2",
          "text": "Privacy and security"
        },
        {
          "id": "p3",
          "text": "Fairness"
        },
        {
          "id": "p4",
          "text": "Transparency"
        },
        {
          "id": "p5",
          "text": "Reliability and safety"
        },
        {
          "id": "p6",
          "text": "Inclusiveness"
        }
      ]
    },
    "answer": {
      "f": "p3",
      "r": "p5",
      "p": "p2",
      "i": "p6",
      "t": "p4",
      "a": "p1"
    },
    "explanation": "The six principles are fairness, reliability and safety, privacy and security, inclusiveness, transparency, and accountability. Exam scenarios often describe a symptom, such as biased ranking, unexplained output, or excluded users, and ask you to name the principle.",
    "learn": {
      "title": "Introduction to AI concepts: Responsible AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/7-responsible-ai"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-34",
    "title": "More than a filter",
    "skill": "Describe principles of responsible AI",
    "type": "mc",
    "prompt": "A team says, 'We turned on content filters, so our generative AI app is now responsible.' What is the best response?",
    "options": [
      {
        "id": "a",
        "text": "Correct. Content filters cover fairness, privacy, transparency, and accountability, so nothing more is needed"
      },
      {
        "id": "b",
        "text": "Content filters help reduce harmful output, but responsible AI also needs the principles applied from design through deployment and operation"
      },
      {
        "id": "c",
        "text": "Content filters are unnecessary when the model is large enough, because larger models already avoid all harmful output"
      },
      {
        "id": "d",
        "text": "Responsible AI applies only to models that make loan decisions"
      }
    ],
    "answer": "b",
    "explanation": "Learn describes content filters as one guardrail against harmful content. A responsible solution considers the principles throughout its lifecycle, from conception and design to implementation and operation, including testing, monitoring, and governance.",
    "learn": {
      "title": "Introduction to AI concepts: Responsible AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/7-responsible-ai"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-07",
    "title": "How a generative model writes",
    "skill": "Describe how generative AI models work",
    "type": "rank",
    "prompt": "Put these steps in the order a transformer-based language model uses to produce the next part of a reply.",
    "options": [
      {
        "id": "tok",
        "text": "Break the prompt into tokens"
      },
      {
        "id": "emb",
        "text": "Turn tokens into vectors (embeddings) with position information"
      },
      {
        "id": "att",
        "text": "Use attention layers to relate each token to the tokens around it"
      },
      {
        "id": "pred",
        "text": "Predict the most probable next token, append it, and repeat"
      }
    ],
    "answer": [
      "tok",
      "emb",
      "att",
      "pred"
    ],
    "explanation": "An LLM tokenises the input, represents tokens as vectors that capture meaning and position, uses attention to build context, and predicts the next token one step at a time. That is why output is fluent but probabilistic, and why grounding matters for factual answers.",
    "learn": {
      "title": "Large language models (LLMs)",
      "url": "https://learn.microsoft.com/en-us/training/modules/fundamentals-generative-ai/3-language-models"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-35",
    "title": "Meaning as coordinates",
    "skill": "Describe how generative AI models work",
    "type": "mc",
    "prompt": "In language models and RAG solutions, what is an embedding?",
    "options": [
      {
        "id": "a",
        "text": "A numeric vector that represents a token or passage so that items with similar meaning sit close together"
      },
      {
        "id": "b",
        "text": "A system prompt that is embedded in every request so the model keeps the same style and tone"
      },
      {
        "id": "c",
        "text": "A compressed copy of the model's training data"
      },
      {
        "id": "d",
        "text": "A preprocessing rule that removes stop words and punctuation before statistical text analysis"
      }
    ],
    "answer": "a",
    "explanation": "Embeddings are vectors with many dimensions that capture semantic relationships. Similarity measures such as cosine similarity can then find related text even when the words differ, which is the basis of vector search in RAG.",
    "learn": {
      "title": "Semantic language models",
      "url": "https://learn.microsoft.com/en-us/training/modules/introduction-language/4-semantic-models"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-08",
    "title": "Pick a model that fits the job",
    "skill": "Identify an appropriate AI model, based on capabilities",
    "type": "match",
    "prompt": "Match each requirement with the kind of model that fits it best.",
    "options": {
      "left": [
        {
          "id": "slm",
          "text": "Run AI features inside a lightweight phone app"
        },
        {
          "id": "mm",
          "text": "Answer questions about a photo a customer uploads"
        },
        {
          "id": "img",
          "text": "Create a new poster image from a text description"
        },
        {
          "id": "emb",
          "text": "Find support articles with a similar meaning to a question"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "An image-generation model"
        },
        {
          "id": "r2",
          "text": "An embeddings model"
        },
        {
          "id": "r3",
          "text": "A small language model"
        },
        {
          "id": "r4",
          "text": "A multimodal (vision-enabled) model"
        }
      ]
    },
    "answer": {
      "slm": "r3",
      "mm": "r4",
      "img": "r1",
      "emb": "r2"
    },
    "explanation": "Choose by capability, then balance quality, safety, and cost. Small language models suit constrained devices, multimodal models accept image and text input, image-generation models produce visuals, and embeddings models produce vectors for semantic search. The Foundry model catalog lets you filter and compare models by these capabilities.",
    "learn": {
      "title": "Generative AI models in Foundry",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-generative-ai-and-agents/2-generative-ai-models"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-36",
    "title": "Reading the model's label",
    "skill": "Identify an appropriate AI model, based on capabilities",
    "type": "multi",
    "prompt": "When comparing models in the Microsoft Foundry model catalog, which information can help you choose? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "Model descriptions and capabilities, such as reasoning, coding, multimodal, or embeddings"
      },
      {
        "id": "b",
        "text": "Benchmark results and performance comparisons"
      },
      {
        "id": "c",
        "text": "Responsible AI documentation, such as model cards and known limitations"
      },
      {
        "id": "d",
        "text": "A guarantee that every model is available in every region with unlimited quota"
      },
      {
        "id": "e",
        "text": "Supported inference tasks and fine-tuning options"
      }
    ],
    "answer": [
      "a",
      "b",
      "c",
      "e"
    ],
    "explanation": "The catalog includes models sold directly by Azure and models from partners and the community. Each comes with descriptions, benchmarks, supported tasks, fine-tuning options, and responsible AI documentation. Availability can still be restricted by region and quota.",
    "learn": {
      "title": "Generative AI models in Foundry",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-generative-ai-and-agents/2-generative-ai-models"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-09",
    "title": "Deployment types",
    "skill": "Identify appropriate model deployment options and configuration parameters",
    "type": "scenario",
    "prompt": "A team will send a very large set of documents to a model for overnight processing and does not need immediate responses. Which Foundry deployment type is designed for this kind of workload?",
    "options": [
      {
        "id": "a",
        "text": "Standard"
      },
      {
        "id": "b",
        "text": "Regional provisioned throughput"
      },
      {
        "id": "c",
        "text": "A playground session"
      },
      {
        "id": "d",
        "text": "Global batch"
      }
    ],
    "answer": "d",
    "explanation": "Deployment types such as standard, global batch, and provisioned throughput control where and how inference runs and how throughput is handled. Batch suits large asynchronous jobs. Provisioned throughput suits predictable, high-volume traffic that needs reserved capacity. Standard is the usual starting point.",
    "learn": {
      "title": "Generative AI models in Foundry",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-generative-ai-and-agents/2-generative-ai-models"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-37",
    "title": "Too many tokens at the gate",
    "skill": "Identify appropriate model deployment options and configuration parameters",
    "type": "scenario",
    "prompt": "A Foundry deployment starts returning rate-limit errors at busy times. The app sends long prompts with a high max output tokens setting. What is a sensible first fix?",
    "options": [
      {
        "id": "a",
        "text": "Raise the temperature so the model answers faster"
      },
      {
        "id": "b",
        "text": "Lower max output tokens or reduce concurrent requests, or raise the deployment's tokens-per-minute (TPM) allocation"
      },
      {
        "id": "c",
        "text": "Move the system prompt into the user prompt so each request is counted as a single message"
      },
      {
        "id": "d",
        "text": "Switch the app to a different Azure region without changing anything else"
      }
    ],
    "answer": "b",
    "explanation": "Each deployment has a TPM allocation, which also implies a requests-per-minute limit. Long prompts and high max output tokens use up TPM faster, which leads to throttling. Reducing token use or concurrency, or assigning more TPM, addresses the cause. Temperature affects randomness, not capacity.",
    "learn": {
      "title": "Generative AI models in Foundry",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-generative-ai-and-agents/2-generative-ai-models"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-38",
    "title": "Temperature and length",
    "skill": "Identify appropriate model deployment options and configuration parameters",
    "type": "match",
    "prompt": "Match each setting with its effect.",
    "options": {
      "left": [
        {
          "id": "temp",
          "text": "Temperature"
        },
        {
          "id": "max",
          "text": "Max output tokens"
        },
        {
          "id": "inst",
          "text": "Instructions (system prompt)"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Caps how long a response can be, which also affects token consumption and throttling"
        },
        {
          "id": "r2",
          "text": "Sets the model's role, tone, tools, and constraints"
        },
        {
          "id": "r3",
          "text": "Controls how creative (higher) or deterministic (lower) the output is"
        }
      ]
    },
    "answer": {
      "temp": "r3",
      "max": "r1",
      "inst": "r2"
    },
    "explanation": "In the Foundry playground you can set temperature and max output tokens, and write instructions. Lower temperature gives more consistent output, and higher temperature gives more variety. None of these settings makes a model factually reliable on its own. Grounding does that.",
    "learn": {
      "title": "Using a generative AI model",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-generative-ai-and-agents/3-using-generative-ai-models"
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
          "text": "Draft a product description from a few bullet points"
        },
        {
          "id": "a",
          "text": "An assistant that checks stock in an inventory system and places a reorder"
        },
        {
          "id": "t",
          "text": "Find people, places, and overall sentiment in customer reviews"
        },
        {
          "id": "s",
          "text": "Turn a caller's question into text, then read the answer aloud"
        },
        {
          "id": "v",
          "text": "Count products on a shelf from store camera images"
        },
        {
          "id": "e",
          "text": "Pull vendor, date, and total from scanned receipts into a database"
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
    "explanation": "AI-901 names these workloads: generative and agentic AI, text analysis, speech, computer vision, and information extraction. An agent goes beyond generating text by using tools to take actions for a user. Real solutions often combine several workloads.",
    "learn": {
      "title": "Introduction to AI concepts: Generative AI and agents",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/2-generative-ai"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-11",
    "title": "Four ways to read a review",
    "skill": "Describe common text analysis techniques",
    "type": "match",
    "prompt": "Match each text analysis technique with its output.",
    "options": {
      "left": [
        {
          "id": "kw",
          "text": "Keyword (key phrase) extraction"
        },
        {
          "id": "ent",
          "text": "Entity detection"
        },
        {
          "id": "sent",
          "text": "Sentiment analysis"
        },
        {
          "id": "sum",
          "text": "Summarization"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "A shorter version that keeps the most important points"
        },
        {
          "id": "r2",
          "text": "A list of the main concepts discussed in the text"
        },
        {
          "id": "r3",
          "text": "Typed items such as Person, Location, Organization, or DateTime"
        },
        {
          "id": "r4",
          "text": "A judgement such as positive, negative, or neutral"
        }
      ]
    },
    "answer": {
      "kw": "r2",
      "ent": "r3",
      "sent": "r4",
      "sum": "r1"
    },
    "explanation": "These are the four techniques the study guide names. Key phrases help with indexing and search, entities are categorised and sometimes sub-typed (for example DateTime: Date), sentiment can be scored per sentence or per document, and summaries condense long text.",
    "learn": {
      "title": "Understand text analysis in Foundry",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-text-analysis-azure/2-azure-language"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-39",
    "title": "Rare words weigh more",
    "skill": "Describe common text analysis techniques",
    "type": "mc",
    "prompt": "Which statistical technique scores a word as important when it appears often in one document but rarely across the rest of a collection?",
    "options": [
      {
        "id": "a",
        "text": "Embedding similarity"
      },
      {
        "id": "b",
        "text": "Term frequency - inverse document frequency (TF-IDF)"
      },
      {
        "id": "c",
        "text": "Speech synthesis"
      },
      {
        "id": "d",
        "text": "Optical character recognition"
      }
    ],
    "answer": "b",
    "explanation": "TF-IDF combines how often a term appears in a document with how rare it is across the corpus, which highlights distinctive words. It is a classic statistical method. Semantic models use embeddings to capture meaning instead of counting words.",
    "learn": {
      "title": "Statistical text analysis",
      "url": "https://learn.microsoft.com/en-us/training/modules/introduction-language/3-statistical-techniques"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-12",
    "title": "Speech in, speech out",
    "skill": "Identify features and capabilities of speech recognition and speech synthesis",
    "type": "match",
    "prompt": "Match each term with its role in speech AI.",
    "options": {
      "left": [
        {
          "id": "ac",
          "text": "Acoustic model"
        },
        {
          "id": "lm",
          "text": "Language model (in speech recognition)"
        },
        {
          "id": "pros",
          "text": "Prosody"
        },
        {
          "id": "voice",
          "text": "Voice selection"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Maps phonemes to likely words and word sequences"
        },
        {
          "id": "r2",
          "text": "The pitch, timing, and stress that make synthesised speech sound natural"
        },
        {
          "id": "r3",
          "text": "Converts audio features into phonemes, the smallest units of sound"
        },
        {
          "id": "r4",
          "text": "One of the two inputs text-to-speech needs, alongside the text itself"
        }
      ]
    },
    "answer": {
      "ac": "r3",
      "lm": "r1",
      "pros": "r2",
      "voice": "r4"
    },
    "explanation": "Speech recognition (speech to text) uses an acoustic model to recognise phonemes and a language model to turn them into words. Speech synthesis (text to speech) needs the text and a voice, and generates prosody so the output sounds natural.",
    "learn": {
      "title": "Speech recognition concepts",
      "url": "https://learn.microsoft.com/en-us/training/modules/introduction-ai-speech/3-speech-recognition"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-40",
    "title": "Live or later?",
    "skill": "Identify features and capabilities of speech recognition and speech synthesis",
    "type": "scenario",
    "prompt": "A call centre has thousands of recorded calls in Azure Storage that need transcripts by next week. Which Azure Speech approach fits?",
    "options": [
      {
        "id": "a",
        "text": "Real-time transcription from a microphone stream"
      },
      {
        "id": "b",
        "text": "Speech synthesis with a neural voice, reading each recording back so it can be checked"
      },
      {
        "id": "c",
        "text": "Batch transcription, pointing to the stored audio files and receiving results asynchronously"
      },
      {
        "id": "d",
        "text": "Voice Live speech-to-speech conversations"
      }
    ],
    "answer": "c",
    "explanation": "Batch transcription processes stored audio, for example referenced by a SAS URI, and returns results asynchronously. Jobs run on a best-effort basis, so they are not for live captions. Real-time transcription suits live speakers, presentations, and demos.",
    "learn": {
      "title": "Speech recognition in Azure Speech",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-speech-azure/2-speech-recognition"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-13",
    "title": "Seeing in three ways",
    "skill": "Identify features and capabilities of computer vision and image-generation models",
    "type": "match",
    "prompt": "Match each computer vision task with its output.",
    "options": {
      "left": [
        {
          "id": "cls",
          "text": "Image classification"
        },
        {
          "id": "det",
          "text": "Object detection"
        },
        {
          "id": "seg",
          "text": "Semantic segmentation"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "A label for each pixel showing which object or area it belongs to"
        },
        {
          "id": "r2",
          "text": "One label describing what the whole image shows"
        },
        {
          "id": "r3",
          "text": "Each object's class and a bounding box showing where it is"
        }
      ]
    },
    "answer": {
      "cls": "r2",
      "det": "r3",
      "seg": "r1"
    },
    "explanation": "Classification labels the whole image, detection locates and classifies multiple objects with bounding boxes, and segmentation classifies individual pixels. Modern multimodal models add contextual image analysis, describing a scene in natural language.",
    "learn": {
      "title": "Computer vision tasks and techniques",
      "url": "https://learn.microsoft.com/en-us/training/modules/introduction-computer-vision/2-overview"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-41",
    "title": "Painting from noise",
    "skill": "Identify features and capabilities of computer vision and image-generation models",
    "type": "mc",
    "prompt": "Most modern image-generation models use diffusion. What does that mean?",
    "options": [
      {
        "id": "a",
        "text": "The model retrieves the closest existing photo from the internet"
      },
      {
        "id": "b",
        "text": "The model starts from random pixels and removes noise step by step, checking against the prompt, until an image matches the description"
      },
      {
        "id": "c",
        "text": "The model sharpens and upscales an uploaded reference photo without changing what the picture shows"
      },
      {
        "id": "d",
        "text": "The model draws an outline, then a person colours it in"
      }
    ],
    "answer": "b",
    "explanation": "Diffusion builds an image iteratively from noise, guided by visual features linked to the prompt. Video generation extends the idea and must also handle physical behaviour and the progression of time across frames.",
    "learn": {
      "title": "Image generation",
      "url": "https://learn.microsoft.com/en-us/training/modules/introduction-computer-vision/5a-generate-images"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-14",
    "title": "From pixels to fields",
    "skill": "Identify techniques to extract information from text, images, audio, and videos",
    "type": "rank",
    "prompt": "Put these stages of a document information-extraction pipeline in a sensible order.",
    "options": [
      {
        "id": "ocr",
        "text": "Use OCR to turn the image of the page into machine-readable text"
      },
      {
        "id": "map",
        "text": "Map values to fields, such as matching '1,234.00' to InvoiceTotal"
      },
      {
        "id": "norm",
        "text": "Normalise and validate values, for example dates in ISO format and totals that add up"
      },
      {
        "id": "int",
        "text": "Send the structured data to a business system or database"
      }
    ],
    "answer": [
      "ocr",
      "map",
      "norm",
      "int"
    ],
    "explanation": "Information extraction turns unstructured content into fields and values. OCR reads the text, field extraction and mapping associate labels with values (increasingly with semantic or generative models), normalisation and validation catch errors, and the result feeds downstream systems.",
    "learn": {
      "title": "Field extraction and mapping",
      "url": "https://learn.microsoft.com/en-us/training/modules/introduction-information-extraction/4-form-extraction"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-31",
    "title": "Grounding versus hoping",
    "skill": "Identify AI workloads and effective prompts",
    "type": "scenario",
    "prompt": "Employees ask an assistant about the company's current travel-expense limits. The base model gives generic, sometimes outdated answers. What is the most appropriate fix?",
    "options": [
      {
        "id": "a",
        "text": "Increase temperature so the model explores more possible answers and is less likely to repeat old ones"
      },
      {
        "id": "b",
        "text": "Retrain a new foundation model on the full policy library every time any policy document changes"
      },
      {
        "id": "c",
        "text": "Use retrieval-augmented generation: retrieve the relevant current policy passages and add them to the prompt as context"
      },
      {
        "id": "d",
        "text": "Lower max output tokens so the model has less room to add made-up details to its answers"
      }
    ],
    "answer": "c",
    "explanation": "Models do not automatically know private or current information. RAG retrieves relevant content and adds it to the prompt so the response is grounded and verifiable. Updating the source data is far cheaper than retraining a model whenever a document changes.",
    "learn": {
      "title": "Understand retrieval-augmented generation",
      "url": "https://learn.microsoft.com/en-us/training/modules/rag-fundamentals/2-understand-rag"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-42",
    "title": "Check the sources first",
    "skill": "Identify AI workloads and effective prompts",
    "type": "scenario",
    "prompt": "A RAG assistant gives a fluent answer with the wrong refund limit. What should you examine first?",
    "options": [
      {
        "id": "a",
        "text": "Whether the correct, current policy passage was actually retrieved and supplied as context"
      },
      {
        "id": "b",
        "text": "Whether the model can be made to write longer, more detailed answers when users ask follow-up questions"
      },
      {
        "id": "c",
        "text": "Whether more unrelated documents can be added to the prompt"
      },
      {
        "id": "d",
        "text": "Whether the model's temperature can be raised"
      }
    ],
    "answer": "a",
    "explanation": "Evaluate retrieval and generation separately. First check relevance, coverage, and ranking of retrieved chunks. Then check whether the answer is grounded, relevant, complete, and correctly cited. A good generator cannot fix a wrong or missing source.",
    "learn": {
      "title": "Evaluate a RAG solution",
      "url": "https://learn.microsoft.com/en-us/training/modules/rag-fundamentals/5-evaluate-rag"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-29",
    "title": "Resource and project",
    "skill": "Deploy a model and interact with it in the Foundry portal",
    "type": "match",
    "prompt": "Match each Microsoft Foundry term with its description.",
    "options": {
      "left": [
        {
          "id": "res",
          "text": "Foundry resource"
        },
        {
          "id": "proj",
          "text": "Foundry project"
        },
        {
          "id": "tools",
          "text": "Foundry Tools"
        },
        {
          "id": "iq",
          "text": "Foundry IQ"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "A workspace inside a resource where you build agents, evaluations, datasets, and connections for one use case"
        },
        {
          "id": "r2",
          "text": "The Azure resource that provides model hosting, the agent service, quotas, security boundaries, and monitoring"
        },
        {
          "id": "r3",
          "text": "A managed knowledge layer that gives agents permission-aware, grounded access to organisational data"
        },
        {
          "id": "r4",
          "text": "Prebuilt Azure AI capabilities such as Azure Speech, Azure Language, Azure Vision, and Azure Content Understanding"
        }
      ]
    },
    "answer": {
      "res": "r2",
      "proj": "r1",
      "tools": "r4",
      "iq": "r3"
    },
    "explanation": "Foundry is a PaaS platform built on Azure for building, deploying, and managing AI apps and agents. A team might have one Foundry resource with many projects. Foundry Tools add prebuilt AI services, and Foundry IQ supplies knowledge to agents.",
    "learn": {
      "title": "Microsoft Foundry for AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-ai-in-azure/4-microsoft-foundry"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-43",
    "title": "Keys to the endpoint",
    "skill": "Create a lightweight chat client application by using the Foundry SDK",
    "type": "mc",
    "prompt": "Which statement best describes how an endpoint, a key, and Azure Key Vault work together in a Foundry-based app?",
    "options": [
      {
        "id": "a",
        "text": "The key is where model responses are stored, and the endpoint reads them from Key Vault"
      },
      {
        "id": "b",
        "text": "The endpoint stores secrets, and the key decides how many tokens a response can contain"
      },
      {
        "id": "c",
        "text": "The endpoint and key are the same value, so either one can be shared publicly"
      },
      {
        "id": "d",
        "text": "The endpoint is the URL the app calls. The key (or a Microsoft Entra ID token) authenticates the call, and secrets like the key belong in Key Vault, not in code"
      }
    ],
    "answer": "d",
    "explanation": "Foundry resources are reached through REST endpoints, either project-level or model endpoints. Requests must present an API key or an Entra ID token. Store keys as secrets in Azure Key Vault and fetch them securely at runtime, for example with a managed identity.",
    "learn": {
      "title": "Developing AI apps on Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-ai-in-azure/3-develop-ai-apps"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-16",
    "title": "From catalog to client",
    "skill": "Deploy a model and interact with it in the Foundry portal",
    "type": "rank",
    "prompt": "Put these steps for building a simple generative AI app with Foundry in order.",
    "options": [
      {
        "id": "proj",
        "text": "Sign in to the Foundry portal and create a project"
      },
      {
        "id": "pick",
        "text": "Choose a model from the model catalog and deploy it"
      },
      {
        "id": "play",
        "text": "Test prompts and parameters in the playground"
      },
      {
        "id": "code",
        "text": "Call the deployed model from your own client application"
      }
    ],
    "answer": [
      "proj",
      "pick",
      "play",
      "code"
    ],
    "explanation": "Learn describes this workflow: create a project, pick and deploy a model, experiment in the playground to capture working settings, then use the configured model in code. Deploying allocates compute, creates an endpoint, fixes the configuration, and turns on monitoring.",
    "learn": {
      "title": "Microsoft Foundry for AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-ai-in-azure/4-microsoft-foundry"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-15",
    "title": "System prompt, user prompt",
    "skill": "Create effective system and user prompts for generative AI models",
    "type": "multi",
    "prompt": "You are building a museum guide chatbot. Which of these texts belong in the system prompt (Instructions) rather than in a user prompt? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "You are a friendly museum guide. Answer only about the exhibits and keep replies under 80 words."
      },
      {
        "id": "b",
        "text": "Which room has the medieval armour?"
      },
      {
        "id": "c",
        "text": "If you do not know the answer, say so and suggest asking staff at the front desk."
      },
      {
        "id": "d",
        "text": "Summarise the history of the dragon tapestry for a ten-year-old."
      }
    ],
    "answer": [
      "a",
      "c"
    ],
    "explanation": "The system prompt, called Instructions in Foundry, sets the model's role, tone, constraints, and fallback behaviour, and is usually set by the application. User prompts carry the specific question or task. Instructions shape behaviour. They are not an access-control mechanism and do not change rate limits.",
    "learn": {
      "title": "Prompts",
      "url": "https://learn.microsoft.com/en-us/training/modules/fundamentals-generative-ai/6-writing-prompts"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-44",
    "title": "A clearer request",
    "skill": "Create effective system and user prompts for generative AI models",
    "type": "multi",
    "prompt": "Which changes usually improve a prompt? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "Be clear and specific about the task"
      },
      {
        "id": "b",
        "text": "Add context, such as the audience, topic, or source document"
      },
      {
        "id": "c",
        "text": "Include an example of the style or format you want"
      },
      {
        "id": "d",
        "text": "Ask for structure, such as a numbered list or a table"
      },
      {
        "id": "e",
        "text": "Keep the request vague so the model can be creative about what you meant"
      }
    ],
    "answer": [
      "a",
      "b",
      "c",
      "d"
    ],
    "explanation": "Learn's prompt tips are to be clear and specific, add context, use examples, and ask for structure. Apps also keep conversation history and can add retrieved data (RAG) so responses stay relevant. Vague prompts tend to produce generic answers.",
    "learn": {
      "title": "Prompts",
      "url": "https://learn.microsoft.com/en-us/training/modules/fundamentals-generative-ai/6-writing-prompts"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-17",
    "title": "A small chat client",
    "skill": "Create a lightweight chat client application by using the Foundry SDK",
    "type": "mc",
    "prompt": "A Python chat client calls a Foundry model through the OpenAI-compatible Responses API with client.responses.create(model=..., input=[...]). What should the model argument contain?",
    "options": [
      {
        "id": "a",
        "text": "The name of the Foundry resource"
      },
      {
        "id": "b",
        "text": "The name of the Azure subscription that contains the Foundry project"
      },
      {
        "id": "c",
        "text": "The deployment name you gave the model when you deployed it"
      },
      {
        "id": "d",
        "text": "The API key for the endpoint"
      }
    ],
    "answer": "c",
    "explanation": "You call a deployment, not a base model. If you did not rename it, the deployment name matches the model name. The input list carries messages with roles such as system and user, and the reply text is read from the response, for example response.output_text.",
    "learn": {
      "title": "Using a generative AI model",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-generative-ai-and-agents/3-using-generative-ai-models"
    },
    "flavor": "",
    "technical": true
  },
  {
    "id": "fy-18",
    "title": "A single agent in the portal",
    "skill": "Create and test a single-agent solution in the Foundry portal",
    "type": "multi",
    "prompt": "In Microsoft Foundry, which components make up an agent's definition? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "A generative AI model for reasoning"
      },
      {
        "id": "b",
        "text": "Instructions that define the agent's role, behaviour, and limits"
      },
      {
        "id": "c",
        "text": "Tools the agent can call to take actions or fetch knowledge"
      },
      {
        "id": "d",
        "text": "A virtual machine scale set that hosts the agent's code"
      },
      {
        "id": "e",
        "text": "An Azure Data Box device for storing its memory"
      }
    ],
    "answer": [
      "a",
      "b",
      "c"
    ],
    "explanation": "An agent packages a model, instructions (its system prompt), and tools, and can also use knowledge sources. Models generate responses. Agents are reusable, task-oriented workers built on top of them. Foundry handles the hosting and orchestration.",
    "learn": {
      "title": "Creating an agent",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-generative-ai-and-agents/4-creating-an-agent"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-45",
    "title": "Choosing the agent's tools",
    "skill": "Create and test a single-agent solution in the Foundry portal",
    "type": "match",
    "prompt": "Match each agent need with a suitable Foundry tool type.",
    "options": {
      "left": [
        {
          "id": "ci",
          "text": "Analyse an uploaded spreadsheet and produce a chart"
        },
        {
          "id": "know",
          "text": "Answer from current public information or approved documents"
        },
        {
          "id": "fn",
          "text": "Create a ticket in the company's helpdesk system"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "A custom function or API tool"
        },
        {
          "id": "r2",
          "text": "Code Interpreter"
        },
        {
          "id": "r3",
          "text": "Knowledge sources or web search"
        }
      ]
    },
    "answer": {
      "ci": "r2",
      "know": "r3",
      "fn": "r1"
    },
    "explanation": "Tools let a model act on external systems. Code Interpreter handles data analysis and files, knowledge and web search tools provide information, and custom functions or APIs connect the agent to business systems. When tools are enabled, the model decides when to call them.",
    "learn": {
      "title": "Creating an agent",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-generative-ai-and-agents/4-creating-an-agent"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-46",
    "title": "Publishing the agent",
    "skill": "Create a lightweight client application for an agent",
    "type": "mc",
    "prompt": "What is the main outcome of publishing an agent in Microsoft Foundry?",
    "options": [
      {
        "id": "a",
        "text": "The agent becomes free to run, whatever its token and tool usage"
      },
      {
        "id": "b",
        "text": "The agent becomes a managed Azure resource with a stable endpoint that other apps can call, without exposing your project or source code"
      },
      {
        "id": "c",
        "text": "The agent can then be used only inside the Foundry portal playground, not from other applications"
      },
      {
        "id": "d",
        "text": "The agent's model is retrained on the conversations it has had"
      }
    ],
    "answer": "b",
    "explanation": "Publishing turns the agent into a shareable Azure resource with a stable endpoint, so you can integrate it into apps. Usage still costs money for model tokens, tools, and connected data services.",
    "learn": {
      "title": "Creating an agent",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-generative-ai-and-agents/4-creating-an-agent"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-19",
    "title": "A client for an agent",
    "skill": "Create a lightweight client application for an agent",
    "type": "mc",
    "prompt": "A Python app should talk to an existing Foundry agent named helpdesk-agent. Using the Foundry Projects SDK (azure-ai-projects), which approach matches the Learn example?",
    "options": [
      {
        "id": "a",
        "text": "Create an AIProjectClient with the project endpoint and DefaultAzureCredential, get an OpenAI client bound to the agent, then create a conversation and a response"
      },
      {
        "id": "b",
        "text": "Call the Azure Speech SDK's SpeechRecognizer with the agent name as the audio file"
      },
      {
        "id": "c",
        "text": "Upload the agent definition to a storage account and wait for an email"
      },
      {
        "id": "d",
        "text": "Send the agent's instructions as the user prompt to a model deployment, which turns the model into the agent"
      }
    ],
    "answer": "a",
    "explanation": "The Projects SDK connects to the project endpoint with an Entra ID credential. project_client.get_openai_client(agent_name=...) binds an OpenAI-compatible client to the agent, and responses are created within a conversation. This calls the agent with its tools and instructions, not just a bare model.",
    "learn": {
      "title": "Creating an agent",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-with-generative-ai-and-agents/4-creating-an-agent"
    },
    "flavor": "",
    "technical": true
  },
  {
    "id": "fy-20",
    "title": "Flexible or deterministic?",
    "skill": "Build a lightweight application that includes text analysis",
    "type": "scenario",
    "prompt": "An automated pipeline must detect the language of each support ticket and return the same structured result (language code and confidence score) every time for the same input. Which approach fits best?",
    "options": [
      {
        "id": "a",
        "text": "Prompt a general-purpose model through the Responses API and parse its free-text reply"
      },
      {
        "id": "b",
        "text": "Use the Azure Language SDK (Azure Language in Foundry Tools), which returns structured, deterministic results"
      },
      {
        "id": "c",
        "text": "Use the chat playground, because it supports follow-up questions"
      },
      {
        "id": "d",
        "text": "Use an image-generation model to render the ticket and read it back"
      }
    ],
    "answer": "b",
    "explanation": "Foundry offers two approaches to text analysis. General-purpose models are flexible and driven by prompts, but their output can vary between calls. Azure Language's purpose-built analyzers return consistent, structured output such as an ISO 639-1 code and a confidence score, which suits automated pipelines.",
    "learn": {
      "title": "Create a client application that analyzes text",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-text-analysis-azure/3-language-sdk"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-47",
    "title": "Redact before you store",
    "skill": "Build a lightweight application that includes text analysis",
    "type": "mc",
    "prompt": "A Python app uses TextAnalyticsClient from the Azure Language SDK. Which method returns both a redacted version of the text and a list of personal details found, such as names, phone numbers, and addresses?",
    "options": [
      {
        "id": "a",
        "text": "detect_language()"
      },
      {
        "id": "b",
        "text": "recognize_pii_entities()"
      },
      {
        "id": "c",
        "text": "responses.create()"
      },
      {
        "id": "d",
        "text": "SpeechSynthesizer.speak_text()"
      }
    ],
    "answer": "b",
    "explanation": "recognize_pii_entities() finds personally identifiable information, returns each entity's category and confidence, and provides redacted_text. detect_language() returns the primary language and a confidence score. The client object is created with your Foundry resource endpoint and a credential.",
    "learn": {
      "title": "Create a client application that analyzes text",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-text-analysis-azure/3-language-sdk"
    },
    "flavor": "",
    "technical": true
  },
  {
    "id": "fy-48",
    "title": "Language tools for an agent",
    "skill": "Build a lightweight application that includes text analysis",
    "type": "mc",
    "prompt": "An agent needs consistent entity recognition and PII detection as part of its workflow. What does the Azure Language MCP server provide?",
    "options": [
      {
        "id": "a",
        "text": "It exposes Azure Language capabilities to agents as tools through the Model Context Protocol, so no custom integration code is needed"
      },
      {
        "id": "b",
        "text": "It replaces the agent's generative model with a rules engine"
      },
      {
        "id": "c",
        "text": "It requires a separate Azure Language resource in addition to the Foundry resource"
      },
      {
        "id": "d",
        "text": "It stores every agent conversation permanently so that the language model can be retrained on it later"
      }
    ],
    "answer": "a",
    "explanation": "MCP is an open standard for connecting agents to tools and data. The agent is the MCP client and the server exposes capabilities. In the Foundry playground you add the Azure Language MCP server as a tool using your Foundry resource name, and no separate Language resource is needed.",
    "learn": {
      "title": "Use Azure Language with an agent",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-text-analysis-azure/4-language-mcp"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-21",
    "title": "Talking with the agent",
    "skill": "Respond to spoken prompts by using a deployed multimodal model",
    "type": "mc",
    "prompt": "You want a real-time spoken conversation with an AI agent: the user speaks, the agent reasons with a generative model, and it replies with speech, including handling interruptions. What does Azure Speech Voice Live provide?",
    "options": [
      {
        "id": "a",
        "text": "Only offline batch transcription of recorded files, with results returned asynchronously later"
      },
      {
        "id": "b",
        "text": "A text-only chat API that needs a separate speech pipeline"
      },
      {
        "id": "c",
        "text": "A fully managed speech-to-speech service that combines speech recognition, a generative model, and speech synthesis in one real-time API"
      },
      {
        "id": "d",
        "text": "A storage service that keeps audio recordings and transcripts together for later batch analysis"
      }
    ],
    "answer": "c",
    "explanation": "Speech-to-speech chains speech to text, reasoning, and text to speech. Voice Live manages this in one service, and you choose a generative model for it. You can also turn on Voice mode for a Foundry agent so the speech configuration lives in the agent. The azure-ai-voicelive Python package handles streaming and interruptions in code.",
    "learn": {
      "title": "Creating a speech-capable agent",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-speech-azure/4-voice-live"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-22",
    "title": "Azure Speech in a small app",
    "skill": "Build a lightweight application by using Azure Speech in Foundry Tools",
    "type": "match",
    "prompt": "Match each Azure Speech SDK class with its role in a Python app (azure-cognitiveservices-speech).",
    "options": {
      "left": [
        {
          "id": "cfg",
          "text": "SpeechConfig"
        },
        {
          "id": "audio",
          "text": "AudioConfig / AudioOutputConfig"
        },
        {
          "id": "rec",
          "text": "SpeechRecognizer"
        },
        {
          "id": "syn",
          "text": "SpeechSynthesizer"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Converts text into spoken audio with a chosen voice"
        },
        {
          "id": "r2",
          "text": "Holds the endpoint and credentials for connecting to Azure Speech"
        },
        {
          "id": "r3",
          "text": "Transcribes audio from a microphone or file into text"
        },
        {
          "id": "r4",
          "text": "Chooses the audio input or output, such as the default microphone, speaker, or a file"
        }
      ]
    },
    "answer": {
      "cfg": "r2",
      "audio": "r4",
      "rec": "r3",
      "syn": "r1"
    },
    "explanation": "A Speech app first creates a SpeechConfig with the Foundry resource endpoint and a key or Entra ID credential. It then picks audio input or output and uses a recogniser (speech to text) or a synthesiser (text to speech). The SDK handles networking, streaming, and response parsing.",
    "learn": {
      "title": "Speech recognition in Azure Speech",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-speech-azure/2-speech-recognition"
    },
    "flavor": "",
    "technical": true
  },
  {
    "id": "fy-49",
    "title": "Why leave the playground?",
    "skill": "Build a lightweight application by using Azure Speech in Foundry Tools",
    "type": "mc",
    "prompt": "A team has tested Azure Speech - Text to Speech in the Foundry playground. Why would they move to the Text-to-Speech SDK?",
    "options": [
      {
        "id": "a",
        "text": "The SDK is needed before you can choose and preview a neural voice in the Foundry playground"
      },
      {
        "id": "b",
        "text": "The SDK replaces the need for Azure Speech models"
      },
      {
        "id": "c",
        "text": "The SDK stores synthesised audio permanently in Azure Storage"
      },
      {
        "id": "d",
        "text": "The SDK lets their own application generate speech, while handling authentication, network communication, and audio output"
      }
    ],
    "answer": "d",
    "explanation": "The playground is for experimenting with voices, speed, and pitch. The SDK brings the capability into application code, either in a client app that plays speech immediately or in a back-end service that writes audio files for later.",
    "learn": {
      "title": "Speech synthesis in Azure Speech",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-speech-azure/3-speech-synthesis"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-23",
    "title": "An image in the prompt",
    "skill": "Interpret visual input in prompts by using a deployed multimodal model",
    "type": "multi",
    "prompt": "Using the Responses API with a vision-capable deployment, how can an app send an image along with a text question? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "As an image URL in the same request as the text"
      },
      {
        "id": "b",
        "text": "As base64-encoded image data in the same request as the text"
      },
      {
        "id": "c",
        "text": "By first converting the image to speech with Azure Speech"
      },
      {
        "id": "d",
        "text": "By attaching it as a resource tag on the deployment"
      }
    ],
    "answer": [
      "a",
      "b"
    ],
    "explanation": "One request can combine a text instruction with one or more images, sent as URLs or base64 data, and a multimodal model reasons over both together. Base64 turns binary image bytes into text that can travel inside JSON.",
    "learn": {
      "title": "Multimodal models for image analysis",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-vision-azure/2-vision-enabled-models"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-24",
    "title": "New pictures from a prompt",
    "skill": "Create new visual outputs by using generative models",
    "type": "mc",
    "prompt": "For most new image-generation projects in Microsoft Foundry, which model family does Learn recommend starting with?",
    "options": [
      {
        "id": "a",
        "text": "The GPT-Image-1 family, especially GPT-Image-1.5"
      },
      {
        "id": "b",
        "text": "GPT-4.1-mini, because vision-enabled chat models are the recommended image generators"
      },
      {
        "id": "c",
        "text": "DALL-E 2, which Learn lists as the default for new projects"
      },
      {
        "id": "d",
        "text": "Sora 2, because it is Foundry's main still-image model"
      }
    ],
    "answer": "a",
    "explanation": "Learn recommends GPT-Image-1.5 for quality, editing support, and enterprise readiness. GPT-Image-1-Mini is a cheaper, faster option, and partner models such as FLUX are also in the catalog. Older study notes often mention DALL-E. GPT-Image-1 builds on those earlier models.",
    "learn": {
      "title": "Image generation models",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-vision-azure/3-image-generation"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-50",
    "title": "Moving pictures take time",
    "skill": "Create new visual outputs by using generative models",
    "type": "rank",
    "prompt": "Put the steps for generating a video with a Sora deployment through the Foundry REST interface in order.",
    "options": [
      {
        "id": "create",
        "text": "Send a request that creates a video generation job and returns a job ID"
      },
      {
        "id": "poll",
        "text": "Poll the job status until it is completed"
      },
      {
        "id": "dl",
        "text": "Download the finished MP4"
      }
    ],
    "answer": [
      "create",
      "poll",
      "dl"
    ],
    "explanation": "Video generation is resource-intensive, so it runs as an asynchronous job, often taking one to five minutes. You need a Sora deployment in a supported region and an API key or Entra ID credential. Sora 2 supports text to video, image to video, and video remix.",
    "learn": {
      "title": "Video generation models",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-vision-azure/4-video-generation"
    },
    "flavor": "",
    "technical": true
  },
  {
    "id": "fy-25",
    "title": "Which visual model?",
    "skill": "Build a lightweight application that includes vision capabilities",
    "type": "match",
    "prompt": "Match each app feature with the kind of Foundry model to deploy.",
    "options": {
      "left": [
        {
          "id": "ana",
          "text": "Explain the chart in an uploaded screenshot"
        },
        {
          "id": "img",
          "text": "Create an illustration for a newsletter from a description"
        },
        {
          "id": "vid",
          "text": "Produce an eight-second promotional clip from a prompt"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "A video-generation model such as Sora 2"
        },
        {
          "id": "r2",
          "text": "A vision-enabled multimodal model such as GPT-4.1-mini"
        },
        {
          "id": "r3",
          "text": "An image-generation model such as GPT-Image-1.5"
        }
      ]
    },
    "answer": {
      "ana": "r2",
      "img": "r3",
      "vid": "r1"
    },
    "explanation": "Multimodal models analyse images and answer in text. Image-generation models create or edit images. Video models create clips through an asynchronous job. In each case the app authenticates to the Foundry resource and passes the deployment name.",
    "learn": {
      "title": "Multimodal models for image analysis",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-vision-azure/2-vision-enabled-models"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-26",
    "title": "More than reading the page",
    "skill": "Extract information from documents and forms by using Azure Content Understanding in Foundry Tools",
    "type": "mc",
    "prompt": "What is the key advantage of Azure Content Understanding over basic OCR when processing invoices?",
    "options": [
      {
        "id": "a",
        "text": "It skips image preprocessing, so text is extracted faster"
      },
      {
        "id": "b",
        "text": "It only works on invoices that use one fixed template"
      },
      {
        "id": "c",
        "text": "It applies a schema to understand document structure and map values to defined fields, even when labels differ or are missing"
      },
      {
        "id": "d",
        "text": "It translates the invoice into another language before extracting text"
      }
    ],
    "answer": "c",
    "explanation": "Basic OCR reads text but does not understand meaning or relationships. Content Understanding uses OCR plus language and multimodal models, and applies a schema semantically. Invoice No., Invoice #, or an unlabelled number can all map to InvoiceNumber, including nested fields such as line items.",
    "learn": {
      "title": "Extract information from documents",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-information-extraction/2-documents"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-52",
    "title": "The analyzer's job",
    "skill": "Extract information from documents and forms by using Azure Content Understanding in Foundry Tools",
    "type": "mc",
    "prompt": "In Azure Content Understanding, what does an analyzer do?",
    "options": [
      {
        "id": "a",
        "text": "It stores extracted data in a database for reporting"
      },
      {
        "id": "b",
        "text": "It defines how content is processed and which structured fields are returned, applying the same schema to every request"
      },
      {
        "id": "c",
        "text": "It converts the JSON output of each analysis into a formatted PDF report for business users"
      },
      {
        "id": "d",
        "text": "It trains a new foundation model from each uploaded document"
      }
    ],
    "answer": "b",
    "explanation": "An analyzer takes input, applies AI analysis with its schema, and returns structured JSON with fields, values, and confidence scores. You can use prebuilt analyzers, such as prebuilt-invoice, or create custom analyzers for your own schema.",
    "learn": {
      "title": "Extract information from documents",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-information-extraction/2-documents"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-27",
    "title": "An analyzer for every medium",
    "skill": "Extract information from images, audio, and video by using Content Understanding",
    "type": "match",
    "prompt": "Match each content type with the prebuilt Content Understanding analyzer ID that Learn uses for it.",
    "options": {
      "left": [
        {
          "id": "inv",
          "text": "A supplier invoice PDF"
        },
        {
          "id": "aud",
          "text": "A recorded voicemail"
        },
        {
          "id": "vid",
          "text": "A recorded team meeting"
        },
        {
          "id": "img",
          "text": "A photo from a conference-room camera"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "prebuilt-videoSearch"
        },
        {
          "id": "r2",
          "text": "prebuilt-imageSearch"
        },
        {
          "id": "r3",
          "text": "prebuilt-invoice"
        },
        {
          "id": "r4",
          "text": "prebuilt-audioSearch"
        }
      ]
    },
    "answer": {
      "inv": "r3",
      "aud": "r4",
      "vid": "r1",
      "img": "r2"
    },
    "explanation": "Content Understanding handles documents, images, audio, and video with the same ingest, analyse, and return-structured-output workflow. With a schema, a voicemail can yield caller, summary, requested actions, and callback number, and a meeting image can yield attendance counts.",
    "learn": {
      "title": "Extract information from audio and video",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-information-extraction/3-audio-video"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-28",
    "title": "A small extraction app",
    "skill": "Build a lightweight application with information extraction capabilities by using Content Understanding",
    "type": "mc",
    "prompt": "A Python app uses the Content Understanding SDK (azure-ai-contentunderstanding) to analyse an invoice from a URL. What happens after the content is submitted?",
    "options": [
      {
        "id": "a",
        "text": "The analysis runs asynchronously, so the app polls until the job completes and then reads the JSON result"
      },
      {
        "id": "b",
        "text": "The full result always returns immediately in the same response"
      },
      {
        "id": "c",
        "text": "The analyzer retrains itself on the submitted invoice"
      },
      {
        "id": "d",
        "text": "The result is written to a storage account, and the app must wait for an email confirmation"
      }
    ],
    "answer": "a",
    "explanation": "Content Understanding analysis is asynchronous: submit the content to an analyzer, poll the operation, then parse the JSON result (markdown, fields, values, and confidence). The app authenticates with the Foundry resource endpoint and an API key or Entra ID.",
    "learn": {
      "title": "Extract information from documents",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-information-extraction/2-documents"
    },
    "flavor": "",
    "technical": true
  },
  {
    "id": "fy-53",
    "title": "One library for many agents",
    "skill": "Create and test a single-agent solution in the Foundry portal",
    "type": "mc",
    "prompt": "An organisation is building finance, facilities, and HR agents. Each needs reliable, permission-aware answers from internal documents. What does Foundry IQ offer?",
    "options": [
      {
        "id": "a",
        "text": "It trains a new foundation model from every document in the organisation"
      },
      {
        "id": "b",
        "text": "It replaces agents with a keyword search page that employees query directly instead of chatting"
      },
      {
        "id": "c",
        "text": "It requires a separate RAG pipeline to be built and maintained for each agent"
      },
      {
        "id": "d",
        "text": "A managed knowledge layer with reusable knowledge bases that several agents can query, with citations and source permissions respected"
      }
    ],
    "answer": "d",
    "explanation": "Foundry IQ is built on Azure AI Search. A knowledge base groups knowledge sources, such as SharePoint, Blob Storage, OneLake, existing search indexes, or web data. Agentic retrieval plans searches, ranks results, and returns cited evidence, so several agents can share one knowledge layer instead of separate pipelines.",
    "learn": {
      "title": "What is Foundry IQ?",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-foundry-iq/2-explore-foundry-iq"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-54",
    "title": "Plan the knowledge base",
    "skill": "Create and test a single-agent solution in the Foundry portal",
    "type": "multi",
    "prompt": "Which considerations does Learn recommend when planning a Foundry IQ knowledge base? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "Scope: which questions the knowledge base should answer"
      },
      {
        "id": "b",
        "text": "Authority: which systems hold the approved source of truth"
      },
      {
        "id": "c",
        "text": "Freshness and access: how current the data must be and who may retrieve each item"
      },
      {
        "id": "d",
        "text": "Add every available source to one knowledge base so nothing is missed"
      }
    ],
    "answer": [
      "a",
      "b",
      "c"
    ],
    "explanation": "Good knowledge bases group sources that belong together. Consider scope, authority, freshness, metadata, content quality, and access. Unrelated or contradictory sources make retrieval less precise.",
    "learn": {
      "title": "Foundry IQ knowledge bases",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-foundry-iq/3-knowledge-bases"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-55",
    "title": "Instructions for grounded answers",
    "skill": "Create effective system and user prompts for generative AI models",
    "type": "scenario",
    "prompt": "An agent has a Foundry IQ knowledge base connected as an MCP tool, but it sometimes answers from general knowledge. What should you change first?",
    "options": [
      {
        "id": "a",
        "text": "Raise the temperature so the agent explores more of the knowledge base and gives broader, more creative answers"
      },
      {
        "id": "b",
        "text": "Update the agent's instructions: say when to use the knowledge base, base claims on retrieved content, cite sources, and say 'I don't know' when evidence is missing"
      },
      {
        "id": "c",
        "text": "Remove the knowledge base and paste every document into the user prompt"
      },
      {
        "id": "d",
        "text": "Give the agent's identity access to every document in the company so it always finds something"
      }
    ],
    "answer": "b",
    "explanation": "Connecting a knowledge base does not guarantee the agent uses it. Instructions should define when to retrieve, how to use and cite evidence, and what to do when evidence is missing. Identities should have only the permissions they need, and testing should include content that tries to change the agent's instructions.",
    "learn": {
      "title": "Connect an agent to Foundry IQ",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-foundry-iq/4-connect-agents"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-56",
    "title": "The caller who pauses",
    "skill": "Respond to spoken prompts by using a deployed multimodal model",
    "type": "scenario",
    "prompt": "A Foundry voice agent uses Basic turn detection. Callers who pause mid-sentence to find a booking number get interrupted by the agent. What should you adjust first?",
    "options": [
      {
        "id": "a",
        "text": "Choose a slower-speaking voice so users have more time to finish their sentences before it replies"
      },
      {
        "id": "b",
        "text": "Add more interim responses such as 'One moment...'"
      },
      {
        "id": "c",
        "text": "Increase the silence duration in the turn detection settings, or try semantic turn detection"
      },
      {
        "id": "d",
        "text": "Switch the agent's interaction mode from voice to text"
      }
    ],
    "answer": "c",
    "explanation": "Turn detection decides when the caller has finished. With Basic detection, a longer silence duration allows natural pauses but can delay replies. Azure semantic detection uses the meaning of the speech instead. Voice choice changes the sound, not the timing. An existing agent's interaction mode cannot be switched between text and voice.",
    "learn": {
      "title": "Test and improve a voice agent",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-foundry-voice-agents/4-test-improve-voice-agent"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-57",
    "title": "Explaining is not doing",
    "skill": "Create and test a single-agent solution in the Foundry portal",
    "type": "mc",
    "prompt": "A voice agent for a shop has returns-policy instructions but no connected tools. A caller asks it to issue a refund now. What is the right behaviour?",
    "options": [
      {
        "id": "a",
        "text": "Explain that it cannot issue refunds and point the caller to the support team or process that can"
      },
      {
        "id": "b",
        "text": "Confirm the refund is complete, because the item meets the policy"
      },
      {
        "id": "c",
        "text": "Ask for the caller's card details so it can process the refund in the conversation"
      },
      {
        "id": "d",
        "text": "End the call without explanation"
      }
    ],
    "answer": "a",
    "explanation": "Learn stresses separating advice from action. An agent should not claim to complete an action it has no tool for, and should avoid collecting unnecessary sensitive data. Guardrails in the instructions should cover this, and real actions need tools, permissions, and confirmation.",
    "learn": {
      "title": "Configure a voice agent for a scenario",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-foundry-voice-agents/3-configure-voice-agent"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-58",
    "title": "Written for the ear",
    "skill": "Create effective system and user prompts for generative AI models",
    "type": "mc",
    "prompt": "A voice agent gives accurate but long answers that callers struggle to follow. Which instruction change helps most?",
    "options": [
      {
        "id": "a",
        "text": "Format every answer as a detailed markdown table"
      },
      {
        "id": "b",
        "text": "Explain every policy detail before letting the caller respond"
      },
      {
        "id": "c",
        "text": "Switch to a different voice"
      },
      {
        "id": "d",
        "text": "Reply in one or two short sentences and ask one question at a time"
      }
    ],
    "answer": "d",
    "explanation": "Callers cannot scan or scroll. Voice instructions should ask for short replies, one question at a time, and clarification instead of guesses. Response length belongs in the instructions, because changing the voice changes only how the answer sounds.",
    "learn": {
      "title": "Configure a voice agent for a scenario",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-foundry-voice-agents/3-configure-voice-agent"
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
        "text": "AI-901 drops AI concepts and responsible AI entirely and tests only Python syntax for calling Azure APIs"
      },
      {
        "id": "b",
        "text": "AI-901 keeps AI concepts and responsible AI (40-45%) and gives most weight (55-60%) to implementing solutions with Microsoft Foundry, expecting basic Python and familiarity with Azure resources"
      },
      {
        "id": "c",
        "text": "AI-901 focuses on training custom models with Azure Machine Learning designer and automated ML"
      },
      {
        "id": "d",
        "text": "AI-901 is identical to AI-900 under a new number, with the same conceptual workload domains and no coding"
      }
    ],
    "answer": "b",
    "explanation": "The AI-901 study guide (skills as of 15 April 2026) has two domains: identify AI concepts and capabilities, and implement AI solutions with Foundry. Topics from the older exam, such as the Azure Machine Learning designer and automated ML, are not in the AI-901 skills list.",
    "learn": {
      "title": "AI-901 study guide (skills as of 15 April 2026)",
      "url": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-901"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "fy-32",
    "title": "A last check before you demo",
    "skill": "Responsible use when implementing Foundry solutions",
    "type": "multi",
    "prompt": "Before demoing a knowledge-grounded Foundry agent, which tests are worth running? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "Questions the knowledge base cannot answer, to check the agent admits it does not know"
      },
      {
        "id": "b",
        "text": "Questions from users with different permissions, to check they only see what they are allowed to"
      },
      {
        "id": "c",
        "text": "Content that tries to change the agent's instructions, to check it resists"
      },
      {
        "id": "d",
        "text": "Only the single question used to build the demo, since it already works"
      },
      {
        "id": "e",
        "text": "Separate checks of retrieval quality and of the final answer's groundedness and citations"
      }
    ],
    "answer": [
      "a",
      "b",
      "c",
      "e"
    ],
    "explanation": "Learn recommends realistic tests: clear questions, multi-source questions, ambiguous ones, unanswerable ones, different permissions, and attempts to override instructions. Evaluate retrieval and response separately, and keep monitoring after launch.",
    "learn": {
      "title": "Connect an agent to Foundry IQ",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-foundry-iq/4-connect-agents"
    },
    "flavor": "",
    "technical": false
  }
];
