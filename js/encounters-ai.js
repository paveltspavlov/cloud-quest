/* Generated from _src/ — edit the Python sources and run _src/build_data.py */
window.CloudQuestData = window.CloudQuestData || {};
window.CloudQuestData.encounters = window.CloudQuestData.encounters || {};
window.CloudQuestData.encounters["ai"] = [
  {
    "id": "ai-01",
    "title": "Software that learns a pattern",
    "skill": "What is artificial intelligence?",
    "type": "mc",
    "prompt": "Which statement best describes artificial intelligence (AI) in everyday practice?",
    "options": [
      {
        "id": "a",
        "text": "Any program that uses a database"
      },
      {
        "id": "b",
        "text": "Systems that perform tasks we usually associate with human intelligence, such as recognising speech, finding patterns, or generating language"
      },
      {
        "id": "c",
        "text": "A synonym for a faster CPU"
      },
      {
        "id": "d",
        "text": "A rule that says computers may never make a mistake"
      }
    ],
    "answer": "b",
    "explanation": "AI is a broad label for systems that do things we often treat as intelligent: classifying images, transcribing speech, drafting text, and so on. It is not magic and it is not 'any software.' Under the hood you will usually find statistical models, rules, or a mix of both, trained or designed for a task.",
    "learn": {
      "title": "Introduction to AI concepts",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/"
    },
    "flavor": "The Grove is full of bold claims. Start with a careful definition.",
    "technical": false
  },
  {
    "id": "ai-02",
    "title": "Machine learning in one sentence",
    "skill": "Machine learning versus classical software",
    "type": "mc",
    "prompt": "How does machine learning (ML) usually differ from a traditional hand-written rules program?",
    "options": [
      {
        "id": "a",
        "text": "ML systems are given examples or feedback and infer patterns, instead of a person listing every rule in code"
      },
      {
        "id": "b",
        "text": "ML never needs data"
      },
      {
        "id": "c",
        "text": "ML can only run on paper, never on a computer"
      },
      {
        "id": "d",
        "text": "Traditional programs cannot use numbers, and ML cannot use text"
      }
    ],
    "answer": "a",
    "explanation": "In classical software, a person writes explicit rules. In machine learning, a model is trained from data (or from rewards in reinforcement learning) so it can generalise to new cases. You still have to choose the task, prepare data, evaluate results, and watch for errors. The model does not remove the need for judgement.",
    "learn": {
      "title": "Introduction to AI concepts",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "ai-03",
    "title": "Three families of machine learning",
    "skill": "Supervised, unsupervised, and reinforcement learning",
    "type": "match",
    "prompt": "Match each machine-learning style with the description that fits it best.",
    "options": {
      "left": [
        {
          "id": "sup",
          "text": "Supervised learning"
        },
        {
          "id": "unsup",
          "text": "Unsupervised learning"
        },
        {
          "id": "rl",
          "text": "Reinforcement learning"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "An agent learns by trying actions and receiving rewards or penalties"
        },
        {
          "id": "r2",
          "text": "The training data includes the correct labels or target values"
        },
        {
          "id": "r3",
          "text": "The system looks for structure in data that has not been labelled in advance"
        }
      ]
    },
    "answer": {
      "sup": "r2",
      "unsup": "r3",
      "rl": "r1"
    },
    "explanation": "Supervised learning trains on labelled examples (this email is spam, this one is not). Unsupervised learning looks for structure, such as clusters, without those labels. Reinforcement learning learns a policy by receiving a reward signal, as in a game or a control task.",
    "learn": {
      "title": "Introduction to AI concepts",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "ai-04",
    "title": "What generative AI adds",
    "skill": "Generative AI",
    "type": "mc",
    "prompt": "What is distinctive about generative AI compared with a model that only classifies or scores an input?",
    "options": [
      {
        "id": "a",
        "text": "Generative AI systems can create new content — such as text, images, or audio — that was not copied word-for-word from a single stored file"
      },
      {
        "id": "b",
        "text": "Generative AI is the only kind of AI that can add two numbers"
      },
      {
        "id": "c",
        "text": "Generative AI never uses a model or a prompt"
      },
      {
        "id": "d",
        "text": "Generative AI is guaranteed to be factually correct"
      }
    ],
    "answer": "a",
    "explanation": "Generative models produce new content in response to a prompt or other input. A classifier might only output a label such as 'cat' or 'dog.' Generative systems are powerful, but they can also invent details that are not true. Creating text is not the same as knowing it is accurate.",
    "learn": {
      "title": "Introduction to generative AI and agents",
      "url": "https://learn.microsoft.com/en-us/training/modules/fundamentals-generative-ai/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "ai-05",
    "title": "When an AI starts taking steps",
    "skill": "Agentic AI",
    "type": "mc",
    "prompt": "Which description best fits an AI agent (agentic AI) as the term is used in current tools?",
    "options": [
      {
        "id": "a",
        "text": "A model that can only format a heading"
      },
      {
        "id": "b",
        "text": "A system that can plan and take actions toward a goal, often by calling tools or other steps, rather than only returning a single reply"
      },
      {
        "id": "c",
        "text": "Any spreadsheet formula"
      },
      {
        "id": "d",
        "text": "A person who works in a call centre"
      }
    ],
    "answer": "b",
    "explanation": "An agent is set up to pursue a goal: it may break a request into steps, call tools (search, a calendar, a database), and come back with a result. That is more than a one-shot chat answer. It also raises the stakes: a wrong action can have real effects, so limits, logging, and human review matter.",
    "learn": {
      "title": "Introduction to generative AI and agents",
      "url": "https://learn.microsoft.com/en-us/training/modules/fundamentals-generative-ai/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "ai-06",
    "title": "Pick the right kind of system",
    "skill": "ML versus generative versus agentic AI",
    "type": "match",
    "prompt": "Match each need with the kind of system that is usually the most direct fit.",
    "options": {
      "left": [
        {
          "id": "n1",
          "text": "Flag incoming invoices that look unusual, using labelled past examples"
        },
        {
          "id": "n2",
          "text": "Draft a first version of a workshop announcement from a short brief"
        },
        {
          "id": "n3",
          "text": "Book a room and send a confirmation by calling calendar and email tools"
        }
      ],
      "right": [
        {
          "id": "ml",
          "text": "A predictive or classification ML model"
        },
        {
          "id": "gen",
          "text": "A generative model used to create content"
        },
        {
          "id": "ag",
          "text": "An agent that can take actions with tools"
        }
      ]
    },
    "answer": {
      "n1": "ml",
      "n2": "gen",
      "n3": "ag"
    },
    "explanation": "Use a classifier or similar ML model when the output is a label or a score. Use generative AI when you need new content. Use an agent when the work requires a sequence of actions and tools. In practice these can be combined, but starting with the simplest fit keeps the design easier to test.",
    "learn": {
      "title": "Introduction to generative AI and agents",
      "url": "https://learn.microsoft.com/en-us/training/modules/fundamentals-generative-ai/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "ai-07",
    "title": "What we mean by a model",
    "skill": "Models",
    "type": "mc",
    "prompt": "In modern AI, what is a 'model'?",
    "options": [
      {
        "id": "a",
        "text": "A fashion display in a shop window"
      },
      {
        "id": "b",
        "text": "A trained or pre-trained system that maps inputs to outputs, such as text to text or image to a caption"
      },
      {
        "id": "c",
        "text": "A printed user manual"
      },
      {
        "id": "d",
        "text": "The physical building where a datacenter stands"
      }
    ],
    "answer": "b",
    "explanation": "A model is the learned (or otherwise configured) function at the centre of an AI system. You send it an input — a prompt, an image, a table of features — and it returns an output. Different models are trained for different jobs, and a larger or newer model is not automatically the right one.",
    "learn": {
      "title": "Introduction to generative AI and agents",
      "url": "https://learn.microsoft.com/en-us/training/modules/fundamentals-generative-ai/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "ai-08",
    "title": "Tokens, not magic syllables",
    "skill": "Tokens",
    "type": "mc",
    "prompt": "What is a token in the context of a large language model?",
    "options": [
      {
        "id": "a",
        "text": "A physical coin you insert into a server"
      },
      {
        "id": "b",
        "text": "A chunk of text (often a word or part of a word) that the model reads and writes; limits and many prices are counted in tokens"
      },
      {
        "id": "c",
        "text": "A synonym for a password"
      },
      {
        "id": "d",
        "text": "A guaranteed citation from a library catalogue"
      }
    ],
    "answer": "b",
    "explanation": "Language models do not read a page the way a person does. They break text into tokens. The context window is the number of tokens the model can consider at once, and many APIs charge by token. Long prompts and long answers both use that budget.",
    "learn": {
      "title": "Introduction to generative AI and agents",
      "url": "https://learn.microsoft.com/en-us/training/modules/fundamentals-generative-ai/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "ai-09",
    "title": "The prompt and the window",
    "skill": "Prompts and context windows",
    "type": "mc",
    "prompt": "A language model starts ignoring the first part of a long brief and only reacts to the last paragraphs. What is the most likely technical reason?",
    "options": [
      {
        "id": "a",
        "text": "The model has feelings and is bored"
      },
      {
        "id": "b",
        "text": "The combined prompt and conversation may have hit the model's context window, so earlier tokens are dropped or compressed"
      },
      {
        "id": "c",
        "text": "All models remember every document on the internet in full, so this cannot happen"
      },
      {
        "id": "d",
        "text": "The context window only applies to images, never to text"
      }
    ],
    "answer": "b",
    "explanation": "A context window is a finite token budget for the current request (and any conversation history you send with it). If you go past it, earlier content may be truncated. Even inside the window, models do not 'remember' like a person; they only see what you include, plus what they were trained on.",
    "learn": {
      "title": "Introduction to generative AI and agents",
      "url": "https://learn.microsoft.com/en-us/training/modules/fundamentals-generative-ai/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "ai-10",
    "title": "Two kinds of instruction",
    "skill": "System and user prompts",
    "type": "mc",
    "prompt": "In a typical chat or agent setup, what is the difference between a system prompt and a user prompt?",
    "options": [
      {
        "id": "a",
        "text": "A system prompt sets standing instructions for the model (role, tone, limits); a user prompt is the actual request in the conversation"
      },
      {
        "id": "b",
        "text": "They are two names for the same field, and order never matters"
      },
      {
        "id": "c",
        "text": "A user prompt can only be an image, and a system prompt can only be a number"
      },
      {
        "id": "d",
        "text": "System prompts are illegal in every country"
      }
    ],
    "answer": "a",
    "explanation": "The system prompt (sometimes called instructions) is the standing brief: who the assistant is, what it must not do, how it should cite sources. The user prompt is the question or task in front of you. Good system prompts are specific and testable. They still cannot force a model to be truthful on every fact.",
    "learn": {
      "title": "Introduction to generative AI and agents",
      "url": "https://learn.microsoft.com/en-us/training/modules/fundamentals-generative-ai/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "ai-11",
    "title": "When the model invents a fact",
    "skill": "Hallucinations",
    "type": "mc",
    "prompt": "A model writes a confident paragraph that includes a book title and a statistic, both of which turn out not to exist. What is this an example of?",
    "options": [
      {
        "id": "a",
        "text": "A hallucination: the model produced a plausible-sounding statement that is not grounded in a true source"
      },
      {
        "id": "b",
        "text": "A successful proof that the model has a private library"
      },
      {
        "id": "c",
        "text": "Encryption"
      },
      {
        "id": "d",
        "text": "A context window expanding without limit"
      }
    ],
    "answer": "a",
    "explanation": "Hallucinations are fluent but untrue or unfounded outputs. They happen because the model is predicting likely text, not looking up a guaranteed fact. Treat important claims as unverified until you check them against a source you trust.",
    "learn": {
      "title": "Introduction to generative AI and agents",
      "url": "https://learn.microsoft.com/en-us/training/modules/fundamentals-generative-ai/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "ai-12",
    "title": "Don't trust, verify",
    "skill": "Evaluating AI output",
    "type": "scenario",
    "prompt": "You asked a model how to brief a Saturday workshop. The answer names a law, a price, and a venue phone number you have not seen before. What should you do before you print the handout?",
    "options": [
      {
        "id": "a",
        "text": "Trust the confident tone; language models only state facts"
      },
      {
        "id": "b",
        "text": "Check each claim against official or first-hand sources, and remove or rewrite anything you cannot verify"
      },
      {
        "id": "c",
        "text": "Ask the same model to swear an oath, which makes the text legally true"
      },
      {
        "id": "d",
        "text": "Publish first and verify only if someone complains"
      }
    ],
    "answer": "b",
    "explanation": "Fluent language is not evidence. For anything that will be taught, printed, or acted on — especially laws, prices, names, and phone numbers — check a primary source. This is ordinary professional caution, and it is the right habit for beginners and experts alike.",
    "learn": {
      "title": "Introduction to generative AI and agents",
      "url": "https://learn.microsoft.com/en-us/training/modules/fundamentals-generative-ai/"
    },
    "flavor": "A workshop facilitator refuses to repeat a claim that cannot be checked.",
    "technical": false
  },
  {
    "id": "ai-13",
    "title": "Temperature and surprise",
    "skill": "Model configuration",
    "type": "mc",
    "prompt": "In many language-model tools, what does raising the temperature usually do?",
    "options": [
      {
        "id": "a",
        "text": "It makes the model physically hotter and faster"
      },
      {
        "id": "b",
        "text": "It increases randomness in the next-token choice, which can make answers more varied — and sometimes less consistent"
      },
      {
        "id": "c",
        "text": "It guarantees factual accuracy"
      },
      {
        "id": "d",
        "text": "It switches the model from text to video"
      }
    ],
    "answer": "b",
    "explanation": "Temperature is a common generation setting. Lower values tend to produce more focused, repetitive wording. Higher values increase variety. Neither setting is a truth control. For a task that should stay consistent, a lower temperature is often a better starting point.",
    "learn": {
      "title": "Introduction to generative AI and agents",
      "url": "https://learn.microsoft.com/en-us/training/modules/fundamentals-generative-ai/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "ai-14",
    "title": "Six principles on the wall",
    "skill": "Responsible AI principles",
    "type": "match",
    "prompt": "Match each responsible AI principle with a short example of what it asks you to consider.",
    "options": {
      "left": [
        {
          "id": "fair",
          "text": "Fairness"
        },
        {
          "id": "rel",
          "text": "Reliability and safety"
        },
        {
          "id": "priv",
          "text": "Privacy and security"
        },
        {
          "id": "inc",
          "text": "Inclusiveness"
        },
        {
          "id": "trans",
          "text": "Transparency"
        },
        {
          "id": "acc",
          "text": "Accountability"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "People can understand that AI is being used and how a system behaves"
        },
        {
          "id": "r2",
          "text": "The system works across languages, abilities, and contexts, not just one group"
        },
        {
          "id": "r3",
          "text": "A person or organization is answerable for how the system is built and used"
        },
        {
          "id": "r4",
          "text": "Outcomes should not unjustly disadvantage a group of people"
        },
        {
          "id": "r5",
          "text": "Personal data is protected, and the system is hard to misuse"
        },
        {
          "id": "r6",
          "text": "The system behaves as intended and fails in a safe, testable way"
        }
      ]
    },
    "answer": {
      "fair": "r4",
      "rel": "r6",
      "priv": "r5",
      "inc": "r2",
      "trans": "r1",
      "acc": "r3"
    },
    "explanation": "Microsoft describes six responsible AI principles: fairness, reliability and safety, privacy and security, inclusiveness, transparency, and accountability. They are a lens for design and review, not a badge you can stamp on an app without evidence. You still need tests, documentation, and a named owner.",
    "learn": {
      "title": "Introduction to AI concepts: Responsible AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/7-responsible-ai"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "ai-15",
    "title": "Fairness is not a slogan",
    "skill": "Fairness",
    "type": "scenario",
    "prompt": "A hiring screen uses a model trained mostly on past employees from one university and one age band. It keeps rejecting qualified applicants from everywhere else. Which principle is most clearly at risk, and what is a reasonable first step?",
    "options": [
      {
        "id": "a",
        "text": "Fairness is at risk; review the training data and test results across groups, and do not use the score as a sole decision"
      },
      {
        "id": "b",
        "text": "Privacy is the only issue, because fairness does not apply to hiring"
      },
      {
        "id": "c",
        "text": "There is no issue if the model's confidence number is high"
      },
      {
        "id": "d",
        "text": "Accountability forbids anyone from testing the model"
      }
    ],
    "answer": "a",
    "explanation": "Fairness asks whether a system treats people justly. A model that mirrors a narrow past will often repeat that narrowness. High confidence is not proof of a fair process. Measure outcomes, fix data and design problems, and keep a human decision in the loop for high-stakes uses.",
    "learn": {
      "title": "Introduction to AI concepts: Responsible AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/7-responsible-ai"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "ai-16",
    "title": "What you type can leave the room",
    "skill": "Privacy and security",
    "type": "mc",
    "prompt": "You want to try a public chatbot. Which habit best respects privacy and security?",
    "options": [
      {
        "id": "a",
        "text": "Paste in customer records, access tokens, and passwords so the model has 'full context'"
      },
      {
        "id": "b",
        "text": "Avoid putting secrets, personal data, or confidential files into a tool you do not control, and use approved, documented services for work data"
      },
      {
        "id": "c",
        "text": "Privacy only matters for images, not for text"
      },
      {
        "id": "d",
        "text": "If the chat window looks empty after you close it, the data never existed"
      }
    ],
    "answer": "b",
    "explanation": "Prompts and uploads can be stored, logged, or used to improve a service, depending on the tool and its terms. Treat anything you type as data you are sharing. Work and personal secrets do not belong in an unapproved public tool. This is a privacy and security issue, not just etiquette.",
    "learn": {
      "title": "Introduction to AI concepts: Responsible AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/7-responsible-ai"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "ai-17",
    "title": "Say that a system is AI",
    "skill": "Transparency",
    "type": "tf",
    "prompt": "Transparency includes telling people when they are interacting with an AI system, and being able to explain the system's limits in language a non-expert can use.",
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
    "explanation": "Transparency means people are not tricked into thinking a system is a human, and that you can explain what it does, what it cannot do, and what data it uses. You do not need to recite the whole training method, but you do need an honest, understandable account.",
    "learn": {
      "title": "Introduction to AI concepts: Responsible AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/7-responsible-ai"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "ai-18",
    "title": "Someone has to own the outcome",
    "skill": "Accountability",
    "type": "mc",
    "prompt": "A school uses a model to draft report comments. A parent finds a serious error in a published comment. Who is accountable?",
    "options": [
      {
        "id": "a",
        "text": "Only the model, because it wrote the words"
      },
      {
        "id": "b",
        "text": "The people and organization who chose, configured, and used the system — they cannot hand responsibility to the model"
      },
      {
        "id": "c",
        "text": "Nobody, because AI outputs cannot be reviewed"
      },
      {
        "id": "d",
        "text": "Only the student, for being described in the comment"
      }
    ],
    "answer": "b",
    "explanation": "Accountability stays with the people and institutions that deploy the system. A model is a tool. If you use it in a process that affects someone, you need a review path, a record of how it was used, and a person who can correct harm.",
    "learn": {
      "title": "Introduction to AI concepts: Responsible AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/7-responsible-ai"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "ai-19",
    "title": "Failing safely",
    "skill": "Reliability and safety",
    "type": "scenario",
    "prompt": "You are testing a helper that answers questions about medicines. In a trial it sometimes invents a dose. What is the responsible next step?",
    "options": [
      {
        "id": "a",
        "text": "Ship it widely, because a few errors are expected and untestable"
      },
      {
        "id": "b",
        "text": "Stop using it for dosing advice, investigate the failures, and restrict the system to uses you can check — or do not use it for this task"
      },
      {
        "id": "c",
        "text": "Raise the temperature so answers sound more confident"
      },
      {
        "id": "d",
        "text": "Hide the errors from testers to protect the project's reputation"
      }
    ],
    "answer": "b",
    "explanation": "Reliability and safety mean the system should do what you intend and fail in a way that does not cause harm. Invented medical doses are a serious failure. Confidence is not a fix. Limit the scope, add checks, or choose a different process.",
    "learn": {
      "title": "Introduction to AI concepts: Responsible AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/7-responsible-ai"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "ai-20",
    "title": "Built for more than one kind of user",
    "skill": "Inclusiveness",
    "type": "mc",
    "prompt": "Which practice best reflects inclusiveness in an AI system?",
    "options": [
      {
        "id": "a",
        "text": "Testing only with one language, one accent, and one type of device because that was convenient"
      },
      {
        "id": "b",
        "text": "Designing and testing so people with different languages, accents, and abilities can use the system, and providing a fallback when they cannot"
      },
      {
        "id": "c",
        "text": "Inclusiveness is only about the color of a logo"
      },
      {
        "id": "d",
        "text": "Refusing to support any accessibility feature, to keep the model 'pure'"
      }
    ],
    "answer": "b",
    "explanation": "Inclusiveness means people are not shut out because of language, disability, or context. That can include multiple languages, captions, alternatives to voice-only interfaces, and test data that is not limited to one group. Convenience in the lab is not a good enough standard.",
    "learn": {
      "title": "Introduction to AI concepts: Responsible AI",
      "url": "https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/7-responsible-ai"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "ai-21",
    "title": "Reading a picture",
    "skill": "Computer vision workloads",
    "type": "mc",
    "prompt": "Which task is a computer vision workload?",
    "options": [
      {
        "id": "a",
        "text": "Detecting whether a photo of a street includes a pedestrian crossing"
      },
      {
        "id": "b",
        "text": "Calculating a monthly cloud bill from a price list"
      },
      {
        "id": "c",
        "text": "Sending an email from a template with no image involved"
      },
      {
        "id": "d",
        "text": "Sorting a spreadsheet by last name only"
      }
    ],
    "answer": "a",
    "explanation": "Computer vision is about understanding images or video: classification, object detection, captioning, reading text in a picture (OCR), and related tasks. Image generation is a related generative workload that creates new pictures rather than only analysing them.",
    "learn": {
      "title": "Introduction to computer vision concepts",
      "url": "https://learn.microsoft.com/en-us/training/modules/introduction-computer-vision/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "ai-22",
    "title": "Working with language",
    "skill": "Text analysis techniques",
    "type": "match",
    "prompt": "Match each text analysis technique with the result it is meant to produce.",
    "options": {
      "left": [
        {
          "id": "kw",
          "text": "Keyword or key-phrase extraction"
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
          "text": "A shorter account of the main points in a longer text"
        },
        {
          "id": "r2",
          "text": "Named things in the text, such as people, places, or organizations"
        },
        {
          "id": "r3",
          "text": "Important terms or phrases that describe what the text is about"
        },
        {
          "id": "r4",
          "text": "A label for the attitude of the text, such as positive, negative, or mixed"
        }
      ]
    },
    "answer": {
      "kw": "r3",
      "ent": "r2",
      "sent": "r4",
      "sum": "r1"
    },
    "explanation": "These are common natural-language processing tasks. They can be done with dedicated language services or with a general generative model. Either way, you should sample the output: sentiment can miss sarcasm, and a summary can drop a detail that mattered.",
    "learn": {
      "title": "Introduction to natural language processing concepts",
      "url": "https://learn.microsoft.com/en-us/training/modules/introduction-language/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "ai-23",
    "title": "Speech in, speech out",
    "skill": "Speech recognition and synthesis",
    "type": "mc",
    "prompt": "Which pair is correct?",
    "options": [
      {
        "id": "a",
        "text": "Speech recognition (speech-to-text) turns spoken audio into text; speech synthesis (text-to-speech) turns text into spoken audio"
      },
      {
        "id": "b",
        "text": "Speech recognition creates a new song from a painting; speech synthesis reads databases into a disk"
      },
      {
        "id": "c",
        "text": "The two terms are exact opposites of what they sound like"
      },
      {
        "id": "d",
        "text": "Speech synthesis is the same as object detection"
      }
    ],
    "answer": "a",
    "explanation": "Speech recognition transcribes audio to text. Speech synthesis reads text aloud. Together they let people talk to a system and hear a reply. Accents, noise, and microphone quality all affect accuracy, so transcripts still need a check when the content matters.",
    "learn": {
      "title": "Introduction to AI speech concepts",
      "url": "https://learn.microsoft.com/en-us/training/modules/introduction-ai-speech/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "ai-24",
    "title": "Grounding an answer in your own files",
    "skill": "Retrieval-augmented generation (RAG)",
    "type": "mc",
    "prompt": "What is retrieval-augmented generation (RAG) trying to do?",
    "options": [
      {
        "id": "a",
        "text": "Replace all databases with a random poem"
      },
      {
        "id": "b",
        "text": "Fetch relevant passages from a knowledge source you provide, then have the model write an answer that uses those passages, often with citations"
      },
      {
        "id": "c",
        "text": "Train a brand-new model from scratch every time a user asks a question"
      },
      {
        "id": "d",
        "text": "Guarantee that hallucinations become impossible in all cases"
      }
    ],
    "answer": "b",
    "explanation": "RAG gives a generative model fresh, relevant context from your documents or data at answer time. It often reduces made-up facts and lets you show sources. It is not a perfect shield: if retrieval misses, or the model overreaches, you can still get a wrong answer. Check the citations.",
    "learn": {
      "title": "Introduction to retrieval-augmented generation concepts",
      "url": "https://learn.microsoft.com/en-us/training/modules/rag-fundamentals/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "ai-25",
    "title": "Prompt, retrieve, or train?",
    "skill": "Choosing how to customise a model",
    "type": "scenario",
    "prompt": "You want a model to answer questions about this year's workshop timetable, which changes every week. Which approach is usually the most practical first choice?",
    "options": [
      {
        "id": "a",
        "text": "Fine-tune a new model from scratch each morning, at high cost, with no documents attached"
      },
      {
        "id": "b",
        "text": "Put the current timetable in the prompt or in a retrieval (RAG) source so answers can follow the latest file"
      },
      {
        "id": "c",
        "text": "A model trained last year will always know this year's dates"
      },
      {
        "id": "d",
        "text": "Customisation is impossible unless you invent a new programming language"
      }
    ],
    "answer": "b",
    "explanation": "For facts that change, give the model the current source: a prompt, a tool, or a retrieval index. Fine-tuning is a heavier step, better for style or a stable specialised skill, and it is a poor way to store dates that move every week. Start with the simplest method you can verify.",
    "learn": {
      "title": "Introduction to retrieval-augmented generation concepts",
      "url": "https://learn.microsoft.com/en-us/training/modules/rag-fundamentals/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "ai-26",
    "title": "More than one kind of input",
    "skill": "Multimodal models",
    "type": "tf",
    "prompt": "A multimodal model can take more than one kind of input or produce more than one kind of output — for example, an image plus a text question, or spoken audio plus a reply in text.",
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
    "explanation": "Multimodal models work across types of content, such as text, images, and audio. That is useful when a user holds up a photo and asks a question about it. The same caution still applies: a fluent caption can be wrong, so check results when they matter.",
    "learn": {
      "title": "Introduction to computer vision concepts",
      "url": "https://learn.microsoft.com/en-us/training/modules/introduction-computer-vision/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "ai-27",
    "title": "Filters that learn",
    "skill": "Convolutional neural networks",
    "type": "mc",
    "prompt": "In a convolutional neural network (CNN) used for image classification, what do the filters do?",
    "options": [
      {
        "id": "a",
        "text": "They apply fixed visual effects chosen by a designer, such as sepia or blur"
      },
      {
        "id": "b",
        "text": "They compress the image file so it uploads faster"
      },
      {
        "id": "c",
        "text": "They extract numeric feature maps from the image, and their weights are adjusted during training to improve predictions"
      },
      {
        "id": "d",
        "text": "They delete pixels that the model does not recognise"
      }
    ],
    "answer": "c",
    "explanation": "CNN filter kernels start with random weights. Training compares predictions with known labels and adjusts the weights so the extracted features become useful. The feature maps are flattened and passed to a fully connected network that outputs a probability for each class.",
    "learn": {
      "title": "Convolutional neural networks",
      "url": "https://learn.microsoft.com/en-us/training/modules/introduction-computer-vision/4-computer-vision-models"
    },
    "flavor": "An old scrying lens, ground by trial and error until it sees what matters.",
    "technical": false
  },
  {
    "id": "ai-28",
    "title": "Patches with context",
    "skill": "Vision transformers and multimodal models",
    "type": "mc",
    "prompt": "Which description best matches a vision transformer (ViT)?",
    "options": [
      {
        "id": "a",
        "text": "A model that splits an image into patches and uses attention to create contextual embeddings for them"
      },
      {
        "id": "b",
        "text": "An image editor that applies filters to change how a picture looks"
      },
      {
        "id": "c",
        "text": "An agent that converts a language model into a speech model"
      },
      {
        "id": "d",
        "text": "An OCR engine that only reads printed text"
      }
    ],
    "answer": "a",
    "explanation": "Vision transformers apply the transformer idea from language to images. Patches play the role of tokens, and attention relates them to each other. Combining image and language embeddings is what lets multimodal models describe pictures or answer questions about them.",
    "learn": {
      "title": "Vision transformers and multimodal models",
      "url": "https://learn.microsoft.com/en-us/training/modules/introduction-computer-vision/5-modern-vision-models"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "ai-29",
    "title": "Listening, step by step",
    "skill": "Speech recognition",
    "type": "rank",
    "prompt": "Put these stages of a speech recognition pipeline in order.",
    "options": [
      {
        "id": "cap",
        "text": "Capture audio and convert the analogue signal to digital"
      },
      {
        "id": "feat",
        "text": "Pre-process: extract features such as MFCCs from the waveform"
      },
      {
        "id": "ac",
        "text": "Acoustic modelling: recognise phonemes"
      },
      {
        "id": "lm",
        "text": "Language modelling and decoding: choose the most likely word sequence"
      },
      {
        "id": "post",
        "text": "Post-process: add punctuation, capitalisation, and number formatting"
      }
    ],
    "answer": [
      "cap",
      "feat",
      "ac",
      "lm",
      "post"
    ],
    "explanation": "Speech recognition turns sound into features, features into phonemes, and phonemes into likely words using a language model and decoding such as beam search. Post-processing makes the transcript readable and can flag low-confidence words for review.",
    "learn": {
      "title": "Speech recognition concepts",
      "url": "https://learn.microsoft.com/en-us/training/modules/introduction-ai-speech/3-speech-recognition"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "ai-30",
    "title": "Cutting the scroll",
    "skill": "Retrieval-augmented generation (RAG)",
    "type": "mc",
    "prompt": "Why are long documents usually split into chunks before they are indexed for RAG?",
    "options": [
      {
        "id": "a",
        "text": "So each chunk can be used to train its own language model"
      },
      {
        "id": "b",
        "text": "So the solution can retrieve focused passages that fit efficiently into a prompt"
      },
      {
        "id": "c",
        "text": "So the original documents can be deleted afterwards"
      },
      {
        "id": "d",
        "text": "So the model no longer needs a system prompt"
      }
    ],
    "answer": "b",
    "explanation": "Chunking is a trade-off. Chunks that are too large waste context and add noise, and chunks that are too small lose the headings or definitions needed to understand them. Slight overlaps keep context at boundaries. Each chunk is then embedded and indexed.",
    "learn": {
      "title": "Prepare data for retrieval",
      "url": "https://learn.microsoft.com/en-us/training/modules/rag-fundamentals/3-prepare-data"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "ai-31",
    "title": "Same meaning, different words",
    "skill": "Retrieval-augmented generation (RAG)",
    "type": "mc",
    "prompt": "A user asks about 'business trip expenses'. The relevant passage is titled 'company travel costs'. Which retrieval approach is most likely to find it?",
    "options": [
      {
        "id": "a",
        "text": "An exact file-name match"
      },
      {
        "id": "b",
        "text": "Random document selection"
      },
      {
        "id": "c",
        "text": "Semantic vector search over embeddings"
      },
      {
        "id": "d",
        "text": "Sorting documents alphabetically"
      }
    ],
    "answer": "c",
    "explanation": "Embeddings place passages with similar meaning close together, so vector search can match them even when the words differ. Many solutions combine keyword and vector search (hybrid search) to get the strengths of both.",
    "learn": {
      "title": "Prepare data for retrieval",
      "url": "https://learn.microsoft.com/en-us/training/modules/rag-fundamentals/3-prepare-data"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "ai-32",
    "title": "A party of specialists",
    "skill": "Agentic AI",
    "type": "mc",
    "prompt": "What is a multi-agent system?",
    "options": [
      {
        "id": "a",
        "text": "Several agents, each with its own specialty, that collaborate, for example one gathers data, another analyses it, and a third acts"
      },
      {
        "id": "b",
        "text": "One agent that runs on several virtual machines for redundancy"
      },
      {
        "id": "c",
        "text": "A chat app with several human operators"
      },
      {
        "id": "d",
        "text": "A model that has been fine-tuned more than once"
      }
    ],
    "answer": "a",
    "explanation": "An agent combines a model, instructions, and tools. In a multi-agent system, specialised agents coordinate, often by prompting each other, to complete work that would be harder for one general agent.",
    "learn": {
      "title": "AI agents",
      "url": "https://learn.microsoft.com/en-us/training/modules/fundamentals-generative-ai/7-agents"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "ai-33",
    "title": "Remembering the conversation",
    "skill": "Prompts and context windows",
    "type": "tf",
    "prompt": "Generative AI chat apps usually keep track of earlier prompts and responses and include them, or a summary of them, in later prompts, so a follow-up question is understood in context.",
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
    "explanation": "Models do not remember earlier turns by themselves. The app sends conversation history with each new prompt. That history uses up context-window space, which is why apps often summarise it.",
    "learn": {
      "title": "Prompts",
      "url": "https://learn.microsoft.com/en-us/training/modules/fundamentals-generative-ai/6-writing-prompts"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "ai-34",
    "title": "Reading the picture of a page",
    "skill": "Information extraction",
    "type": "mc",
    "prompt": "In an information-extraction solution, what is optical character recognition (OCR) used for?",
    "options": [
      {
        "id": "a",
        "text": "Copying cloud data to a local device for processing"
      },
      {
        "id": "b",
        "text": "Converting images of text into machine-readable text"
      },
      {
        "id": "c",
        "text": "Turning JSON data into images"
      },
      {
        "id": "d",
        "text": "Translating speech into another language"
      }
    ],
    "answer": "b",
    "explanation": "OCR is the first step for scanned documents and photos: acquire the image, enhance it, detect text regions, and recognise characters. Field extraction and mapping then turn that text into labelled values.",
    "learn": {
      "title": "Optical character recognition (OCR)",
      "url": "https://learn.microsoft.com/en-us/training/modules/introduction-information-extraction/3-vision-extraction"
    },
    "flavor": "",
    "technical": false
  }
];
