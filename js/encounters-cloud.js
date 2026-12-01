/* Generated from _src/ — edit the Python sources and run _src/build_data.py */
window.CloudQuestData = window.CloudQuestData || {};
window.CloudQuestData.encounters = window.CloudQuestData.encounters || {};
window.CloudQuestData.encounters["cloud"] = [
  {
    "id": "cloud-01",
    "title": "What the cloud actually is",
    "skill": "Define cloud computing",
    "type": "mc",
    "prompt": "Which statement best describes cloud computing?",
    "options": [
      {
        "id": "a",
        "text": "Buying servers once, installing them in your own building, and running them yourself for their full lifetime"
      },
      {
        "id": "b",
        "text": "Delivering computing services such as servers, storage, networking, and software over the internet, on demand"
      },
      {
        "id": "c",
        "text": "A single company's private Wi-Fi network"
      },
      {
        "id": "d",
        "text": "Any website that stores a password"
      }
    ],
    "answer": "b",
    "explanation": "Cloud computing means you can request computing services over the internet and use them on demand, instead of buying and running all of the hardware yourself. You still need a network connection and an account with a provider, but you do not have to own the datacenter.",
    "learn": {
      "title": "Describe cloud computing",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/"
    },
    "flavor": "A trader in the Commons asks for a plain definition, not a slogan.",
    "technical": false
  },
  {
    "id": "cloud-02",
    "title": "Spending: CapEx or OpEx?",
    "skill": "Compare cloud pricing models",
    "type": "mc",
    "prompt": "A library buys its own servers and a new air conditioner for a back-room datacenter. A nearby workshop pays a monthly bill only for the virtual machines it actually runs. Which pair is correct?",
    "options": [
      {
        "id": "a",
        "text": "The library is using operational expenditure (OpEx); the workshop is using capital expenditure (CapEx)"
      },
      {
        "id": "b",
        "text": "Both are capital expenditure (CapEx), because both involve computers"
      },
      {
        "id": "c",
        "text": "The library is using capital expenditure (CapEx); the workshop is using operational expenditure (OpEx)"
      },
      {
        "id": "d",
        "text": "Both are operational expenditure (OpEx), because both can be paid with a debit card"
      }
    ],
    "answer": "c",
    "explanation": "Capital expenditure (CapEx) is an upfront spend on assets you own, such as servers and cooling. Operational expenditure (OpEx) is an ongoing cost for services you use, such as a monthly cloud bill. Moving workloads to a public cloud often shifts spend from CapEx toward OpEx, though you can still have some of each.",
    "learn": {
      "title": "Describe cloud computing",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "cloud-03",
    "title": "Pay for what you use",
    "skill": "Describe the consumption-based model",
    "type": "tf",
    "prompt": "In a consumption-based cloud model, you typically pay only for the resources you use, and you can stop paying for a resource after you delete or stop it (subject to the service's billing rules).",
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
    "explanation": "A consumption-based, or pay-as-you-go, model charges for usage rather than a large upfront purchase. If you de-allocate or delete a resource, you usually stop paying for that compute. Some costs can remain — for example, storage you did not delete, or a reserved reservation you already committed to — so it is still worth checking the bill.",
    "learn": {
      "title": "Describe cloud computing",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "cloud-04",
    "title": "Three ways to host the cloud",
    "skill": "Define cloud models",
    "type": "match",
    "prompt": "Match each cloud deployment model with the description that fits it best.",
    "options": {
      "left": [
        {
          "id": "public",
          "text": "Public cloud"
        },
        {
          "id": "private",
          "text": "Private cloud"
        },
        {
          "id": "hybrid",
          "text": "Hybrid cloud"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "A mix of public and private environments, connected so workloads can span both"
        },
        {
          "id": "r2",
          "text": "Computing services offered over the internet by a provider and shared across many customers"
        },
        {
          "id": "r3",
          "text": "Cloud-style services used by one organization, often in its own datacenter or a dedicated environment"
        }
      ]
    },
    "answer": {
      "public": "r2",
      "private": "r3",
      "hybrid": "r1"
    },
    "explanation": "A public cloud is operated by a provider and shared by many customers. A private cloud is dedicated to one organization. A hybrid cloud connects the two so you can keep some systems in one place and use the public cloud for others.",
    "learn": {
      "title": "Describe cloud computing",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "cloud-05",
    "title": "When a private cloud is the better path",
    "skill": "Identify appropriate use cases for each cloud model",
    "type": "scenario",
    "prompt": "A public-sector office must keep a set of records on infrastructure that only it controls, with no sharing of the underlying hosts. Which deployment model fits that requirement most directly?",
    "options": [
      {
        "id": "a",
        "text": "Public cloud, because all government data must be public"
      },
      {
        "id": "b",
        "text": "Private cloud, because the environment is dedicated to that organization"
      },
      {
        "id": "c",
        "text": "Hybrid cloud is the only legal option in every country"
      },
      {
        "id": "d",
        "text": "Serverless, because serverless never uses servers"
      }
    ],
    "answer": "b",
    "explanation": "A private cloud is the usual fit when an organization needs exclusive control of the environment, often for regulation, policy, or strict isolation. Many offices still use a hybrid model for other, less restricted workloads — but the requirement in this scenario points to a private environment.",
    "learn": {
      "title": "Describe cloud computing",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/"
    },
    "flavor": "A town records office has a legal duty to keep certain files off shared public infrastructure.",
    "technical": false
  },
  {
    "id": "cloud-06",
    "title": "A hybrid case in town",
    "skill": "Identify appropriate use cases for each cloud model",
    "type": "scenario",
    "prompt": "A clinic keeps its patient-record system on servers it already owns, but it wants to use a public cloud service for a public appointment-booking website and burst capacity during busy weeks. What model is this?",
    "options": [
      {
        "id": "a",
        "text": "Public cloud only, because part of the work is on the internet"
      },
      {
        "id": "b",
        "text": "Private cloud only, because medical data is involved"
      },
      {
        "id": "c",
        "text": "Hybrid cloud, because on-premises systems and public cloud services are used together"
      },
      {
        "id": "d",
        "text": "A mainframe, because that is the only way to combine two systems"
      }
    ],
    "answer": "c",
    "explanation": "Hybrid cloud is the combination of a private or on-premises environment with a public cloud, with connections between them. It is a common pattern when some systems stay put and others are a better fit for a public provider.",
    "learn": {
      "title": "Describe cloud computing",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "cloud-07",
    "title": "Who is responsible for what?",
    "skill": "Describe the shared responsibility model",
    "type": "mc",
    "prompt": "In the shared responsibility model, which statement is accurate?",
    "options": [
      {
        "id": "a",
        "text": "The cloud provider is responsible for everything, including your passwords and the data you store"
      },
      {
        "id": "b",
        "text": "You are responsible for the physical datacenter even when you use a public cloud"
      },
      {
        "id": "c",
        "text": "Responsibility is shared: the provider always handles some parts of the stack, and you remain responsible for others, such as your data and access"
      },
      {
        "id": "d",
        "text": "Shared responsibility applies only to email services"
      }
    ],
    "answer": "c",
    "explanation": "Public cloud does not mean the provider takes on every risk. The provider is responsible for the underlying cloud platform (and, always, the physical datacenter in a public cloud). You remain responsible for things such as your data, identities, and the way you configure services. The exact split shifts with the service type: you do more of the work on IaaS than on SaaS.",
    "learn": {
      "title": "Describe cloud computing",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "cloud-08",
    "title": "The customer's share of the load",
    "skill": "Describe the shared responsibility model",
    "type": "rank",
    "prompt": "Rank these service types from the most customer responsibility to the least customer responsibility.",
    "options": [
      {
        "id": "iaas",
        "text": "Infrastructure as a service (IaaS)"
      },
      {
        "id": "paas",
        "text": "Platform as a service (PaaS)"
      },
      {
        "id": "saas",
        "text": "Software as a service (SaaS)"
      }
    ],
    "answer": [
      "iaas",
      "paas",
      "saas"
    ],
    "explanation": "With IaaS you typically manage the operating system, runtime, and applications, as well as your data and access. With PaaS the provider manages more of the platform, and you focus on your app and data. With SaaS the provider runs the application, and you mainly manage your data, identities, and how people use the service. In all three cases you still own your data and access decisions.",
    "learn": {
      "title": "Describe cloud computing",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "cloud-09",
    "title": "The IaaS bargain",
    "skill": "Describe infrastructure as a service (IaaS)",
    "type": "mc",
    "prompt": "What is the most accurate description of infrastructure as a service (IaaS)?",
    "options": [
      {
        "id": "a",
        "text": "A finished application, such as a web mailbox, that you only sign in to"
      },
      {
        "id": "b",
        "text": "Virtualized compute, storage, and networking that you rent; you still manage the operating system and what you install on it"
      },
      {
        "id": "c",
        "text": "A platform that completely hides servers and only lets you paste in application code"
      },
      {
        "id": "d",
        "text": "A physical server that a courier delivers to your office"
      }
    ],
    "answer": "b",
    "explanation": "IaaS gives you building blocks such as virtual machines, storage, and networks. You decide the operating system, patches, and software. The provider supplies and runs the physical hosts and the virtualization layer. It is a good fit when you need control over the OS or you are lifting an existing server workload into the cloud.",
    "learn": {
      "title": "Describe cloud service types",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-service-types/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "cloud-10",
    "title": "The PaaS bargain",
    "skill": "Describe platform as a service (PaaS)",
    "type": "scenario",
    "prompt": "A small team wants to deploy a web app without patching operating systems or managing web-server VMs. They will still write and ship the application code. Which service type is the best fit?",
    "options": [
      {
        "id": "a",
        "text": "IaaS, because every web app must run on a virtual machine you patch yourself"
      },
      {
        "id": "b",
        "text": "PaaS, because the provider manages the platform and you focus on the application"
      },
      {
        "id": "c",
        "text": "SaaS, because writing your own code is the definition of SaaS"
      },
      {
        "id": "d",
        "text": "A private wire between two laptops, because that is a platform"
      }
    ],
    "answer": "b",
    "explanation": "PaaS provides a managed platform for building and running applications. You bring the code (and your data), while the provider handles things such as the operating system, runtime, and much of the infrastructure. Azure App Service is a typical example of this idea.",
    "learn": {
      "title": "Describe cloud service types",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-service-types/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "cloud-11",
    "title": "The SaaS bargain",
    "skill": "Describe software as a service (SaaS)",
    "type": "mc",
    "prompt": "Which example is software as a service (SaaS)?",
    "options": [
      {
        "id": "a",
        "text": "A virtual machine you create and then install a database engine on"
      },
      {
        "id": "b",
        "text": "A managed app platform where you deploy a custom API you wrote"
      },
      {
        "id": "c",
        "text": "An email or office application you use in the browser under a subscription, where the provider runs the application for you"
      },
      {
        "id": "d",
        "text": "A rack of disks you mount in a cupboard"
      }
    ],
    "answer": "c",
    "explanation": "SaaS is a complete application delivered as a service. You sign in and use it; you do not install or patch the app yourself. Microsoft 365 is a well-known example. You still decide who in your organization may use it and how you handle the data you put in it.",
    "learn": {
      "title": "Describe cloud service types",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-service-types/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "cloud-12",
    "title": "Pick the right service type",
    "skill": "Identify appropriate use cases for each cloud service type",
    "type": "match",
    "prompt": "Match each need with the service type that usually fits it best.",
    "options": {
      "left": [
        {
          "id": "need1",
          "text": "You need to run a custom operating system image and install specialized drivers"
        },
        {
          "id": "need2",
          "text": "You want to deploy your own web app but not manage the servers underneath it"
        },
        {
          "id": "need3",
          "text": "You want a ready-made business application that staff can use immediately"
        }
      ],
      "right": [
        {
          "id": "iaas",
          "text": "IaaS"
        },
        {
          "id": "paas",
          "text": "PaaS"
        },
        {
          "id": "saas",
          "text": "SaaS"
        }
      ]
    },
    "answer": {
      "need1": "iaas",
      "need2": "paas",
      "need3": "saas"
    },
    "explanation": "Choose IaaS when you need OS-level control. Choose PaaS when you want to ship your own application without running the servers. Choose SaaS when a ready-made application already does the job.",
    "learn": {
      "title": "Describe cloud service types",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-service-types/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "cloud-13",
    "title": "Staying up: high availability",
    "skill": "Describe the benefits of high availability and scalability",
    "type": "mc",
    "prompt": "What does high availability mean in a cloud context?",
    "options": [
      {
        "id": "a",
        "text": "The service is designed to keep running, with little downtime, often backed by a service-level agreement (SLA)"
      },
      {
        "id": "b",
        "text": "The service can only be used during office hours"
      },
      {
        "id": "c",
        "text": "The service is always free"
      },
      {
        "id": "d",
        "text": "Data is deleted after 30 days so the system stays 'available'"
      }
    ],
    "answer": "a",
    "explanation": "High availability is about keeping a service running even when something fails. Cloud providers design for this with redundancy and published SLAs that describe a target uptime. High availability is not the same thing as scalability, which is about handling more (or less) load.",
    "learn": {
      "title": "Describe the benefits of using cloud services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "cloud-14",
    "title": "Scale out, or scale up?",
    "skill": "Describe the benefits of high availability and scalability",
    "type": "mc",
    "prompt": "A booking site adds more web servers when traffic rises, then removes them when traffic falls. What is this an example of?",
    "options": [
      {
        "id": "a",
        "text": "Vertical scaling only (scale up), because the existing server was made bigger"
      },
      {
        "id": "b",
        "text": "Horizontal scaling (scale out and in), because the number of instances changed"
      },
      {
        "id": "c",
        "text": "Capital expenditure, because new physical boxes were purchased for the office"
      },
      {
        "id": "d",
        "text": "A private cloud, because the site is used by the public"
      }
    ],
    "answer": "b",
    "explanation": "Horizontal scaling adds or removes instances. Vertical scaling changes the size of an existing instance (more CPU or memory). Cloud services often support both, and some can scale automatically with demand — a related idea called elasticity.",
    "learn": {
      "title": "Describe the benefits of using cloud services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "cloud-15",
    "title": "Elasticity is not a synonym for backup",
    "skill": "Describe the benefits of high availability and scalability",
    "type": "tf",
    "prompt": "Elasticity means a service can automatically add or remove resources as demand changes, so you use (and pay for) closer to what you need at the time.",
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
    "explanation": "Elasticity is automatic scaling with demand. It is one reason cloud costs can follow usage more closely than a fixed stack of office servers. It is not the same as backup, disaster recovery, or high availability, even though a well-designed system may need all of these.",
    "learn": {
      "title": "Describe the benefits of using cloud services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "cloud-16",
    "title": "Reliability and predictability",
    "skill": "Describe the benefits of reliability and predictability",
    "type": "mc",
    "prompt": "Which pair best matches the cloud benefits of reliability and predictability?",
    "options": [
      {
        "id": "a",
        "text": "Reliability is about recovering from failure and keeping a workload working; predictability is about performance and cost behaving in ways you can plan for"
      },
      {
        "id": "b",
        "text": "Reliability means the price never changes; predictability means backups are optional"
      },
      {
        "id": "c",
        "text": "Both words only refer to the color scheme of a portal"
      },
      {
        "id": "d",
        "text": "Reliability is a marketing term with no practical meaning; predictability is the same as IaaS"
      }
    ],
    "answer": "a",
    "explanation": "Reliability includes designing for failure and being able to recover — for example with redundancy and backups. Predictability has two everyday sides: performance you can plan for, and costs you can estimate and monitor instead of being surprised at the end of the month.",
    "learn": {
      "title": "Describe the benefits of using cloud services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "cloud-17",
    "title": "Security does not end at the provider",
    "skill": "Describe the benefits of security and governance",
    "type": "scenario",
    "prompt": "A team moves a public website to a well-known cloud provider and says, 'The provider is secure, so we do not need accounts, reviews, or access rules of our own.' What is the sound response?",
    "options": [
      {
        "id": "a",
        "text": "They are right: the shared responsibility model puts every security task on the provider"
      },
      {
        "id": "b",
        "text": "The provider secures parts of the platform, but the team still has to govern identities, configuration, and the data they put in the cloud"
      },
      {
        "id": "c",
        "text": "Cloud platforms cannot offer any security tools, so the team must move back on-premises"
      },
      {
        "id": "d",
        "text": "Governance is only a concern for banks in a single country"
      }
    ],
    "answer": "b",
    "explanation": "A benefit of cloud is that providers invest heavily in physical and platform security, and they offer tools for policy, identity, and monitoring. That does not remove your job. You still decide who has access, how resources are configured, and how data is classified and protected.",
    "learn": {
      "title": "Describe the benefits of using cloud services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "cloud-18",
    "title": "Manageability in practice",
    "skill": "Describe the benefits of manageability",
    "type": "mc",
    "prompt": "Which example best illustrates the manageability benefit of cloud services?",
    "options": [
      {
        "id": "a",
        "text": "You can manage resources through a web portal, command-line tools, and APIs, and often automate changes instead of walking to a server room"
      },
      {
        "id": "b",
        "text": "You can never automate a change, because cloud resources are always changed by hand"
      },
      {
        "id": "c",
        "text": "You must fly to the provider's datacenter to reboot a virtual machine"
      },
      {
        "id": "d",
        "text": "Manageability means no one is allowed to look at logs"
      }
    ],
    "answer": "a",
    "explanation": "Cloud platforms are built to be managed remotely: portals, shells, APIs, and templates. That makes routine work easier to standardise and audit. Manageability is about how you operate the environment, not about hiding it.",
    "learn": {
      "title": "Describe the benefits of using cloud services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "cloud-19",
    "title": "What 'serverless' really means",
    "skill": "Describe serverless",
    "type": "mc",
    "prompt": "What is the most accurate description of serverless computing?",
    "options": [
      {
        "id": "a",
        "text": "There are no servers anywhere; code runs on the user's keyboard"
      },
      {
        "id": "b",
        "text": "You still use servers, but the provider runs them. You publish code or a workflow and are typically billed for the executions, not for a server you keep running all day"
      },
      {
        "id": "c",
        "text": "Serverless is another name for a virtual machine you patch every week"
      },
      {
        "id": "d",
        "text": "Serverless means the application cannot connect to a database"
      }
    ],
    "answer": "b",
    "explanation": "Serverless does not mean servers have vanished. It means you do not provision or patch those servers yourself. You provide the code or workflow, the platform runs it on demand, and billing is usually tied to use. Azure Functions is a common example. You still design for limits, permissions, and cost.",
    "learn": {
      "title": "Describe cloud computing",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "cloud-20",
    "title": "Pricing models, side by side",
    "skill": "Compare cloud pricing models",
    "type": "mc",
    "prompt": "A project will run the same database at a steady size for a year. Another project spikes for two days around an event and is quiet otherwise. Which pricing approach is usually the more sensible starting point for each?",
    "options": [
      {
        "id": "a",
        "text": "Pay-as-you-go for the steady database; a long reservation for the two-day spike"
      },
      {
        "id": "b",
        "text": "A reserved or committed offer for the steady database; pay-as-you-go (consumption) for the short spike"
      },
      {
        "id": "c",
        "text": "Both must be paid as a one-time CapEx purchase of hardware"
      },
      {
        "id": "d",
        "text": "Cloud pricing is random and cannot be planned"
      }
    ],
    "answer": "b",
    "explanation": "Pay-as-you-go suits variable or short-lived work. If you know you will use a resource steadily, a reservation or similar committed discount can lower the unit price in exchange for a term commitment. Always check the current offer rules, because names and terms change — but the idea, 'commit for steady use, consume for spikes,' is stable.",
    "learn": {
      "title": "Describe cloud computing",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "cloud-21",
    "title": "Regions and distance, in general",
    "skill": "Describe the benefits of high availability and scalability",
    "type": "mc",
    "prompt": "Why do cloud providers offer more than one geographic region?",
    "options": [
      {
        "id": "a",
        "text": "Only so that marketing teams have more names to print"
      },
      {
        "id": "b",
        "text": "So you can place services closer to users, meet data-residency needs, and design for recovery if one location has a major outage"
      },
      {
        "id": "c",
        "text": "Because a cloud can legally operate in only one city worldwide"
      },
      {
        "id": "d",
        "text": "Because virtual machines cannot start unless every region is used at once"
      }
    ],
    "answer": "b",
    "explanation": "Regions let you choose where resources live. That matters for latency, for laws and policies about where data is stored, and for resilience: a design that copies or fails over to another region can survive a large local failure. The exact options depend on the provider and the service.",
    "learn": {
      "title": "Describe the benefits of using cloud services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "cloud-22",
    "title": "A workshop's first hosting choice",
    "skill": "Identify appropriate use cases for each cloud service type",
    "type": "scenario",
    "prompt": "A volunteer group needs shared email, calendars, and document editing for 15 people, starting next week, with no staff to patch mail servers. What is the most appropriate starting point?",
    "options": [
      {
        "id": "a",
        "text": "Build an IaaS mail server and learn to patch it as you go"
      },
      {
        "id": "b",
        "text": "Use a SaaS office and email suite, and spend your effort on accounts and good sharing habits"
      },
      {
        "id": "c",
        "text": "Buy a hardware rack before you choose any software"
      },
      {
        "id": "d",
        "text": "Write a custom PaaS operating system"
      }
    ],
    "answer": "b",
    "explanation": "When a ready-made application already covers the need and you do not want to run the servers, SaaS is the straightforward choice. IaaS would shift a lot of operations onto a small volunteer team. You still need to manage who has access and how files are shared.",
    "learn": {
      "title": "Describe cloud service types",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-service-types/"
    },
    "flavor": "A community workshop needs a simple public site and a mailbox, not a private datacenter.",
    "technical": false
  },
  {
    "id": "cloud-23",
    "title": "What the customer still owns on SaaS",
    "skill": "Describe the shared responsibility model",
    "type": "multi",
    "prompt": "Even when you use a SaaS application in a public cloud, which responsibilities typically remain yours? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "The data you put into the application"
      },
      {
        "id": "b",
        "text": "Who in your organization is allowed to sign in, and how strongly they must authenticate"
      },
      {
        "id": "c",
        "text": "Physical security of the provider's datacenter cameras and doors"
      },
      {
        "id": "d",
        "text": "How you classify, share, and retain the information you store"
      }
    ],
    "answer": [
      "a",
      "b",
      "d"
    ],
    "explanation": "On SaaS, the provider runs the application and the datacenter. You still own your data, your accounts, and your rules for sharing and retention. Physical security of the provider's buildings is the provider's responsibility in a public cloud.",
    "learn": {
      "title": "Describe cloud computing",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "cloud-24",
    "title": "A claim you should check",
    "skill": "Describe the benefits of reliability and predictability",
    "type": "scenario",
    "prompt": "A flyer says 'the cloud is always cheaper and never goes down.' What is the most accurate response?",
    "options": [
      {
        "id": "a",
        "text": "The flyer is correct for every workload, so no further thinking is required"
      },
      {
        "id": "b",
        "text": "Cloud can reduce waste and improve uptime when you design and operate it well, but costs depend on usage and configuration, and outages can still happen"
      },
      {
        "id": "c",
        "text": "Cloud is always more expensive than owning servers, so the flyer is simply reversed"
      },
      {
        "id": "d",
        "text": "Uptime is guaranteed for every free hobby project, worldwide"
      }
    ],
    "answer": "b",
    "explanation": "Cloud is a set of tools, not a guarantee. You can often improve availability and avoid buying spare hardware you rarely use, but a mis-sized or forgotten resource can cost more than you expect, and no provider is immune to incidents. Read the SLA, watch actual spend, and design for failure.",
    "learn": {
      "title": "Describe the benefits of using cloud services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/"
    },
    "flavor": "In the Commons, every grand claim is tested against evidence.",
    "technical": false
  },
  {
    "id": "cloud-25",
    "title": "More than one landlord",
    "skill": "Define cloud models",
    "type": "mc",
    "prompt": "A company runs its website on one public cloud provider and its analytics on another. Which cloud model describes this?",
    "options": [
      {
        "id": "a",
        "text": "Private cloud"
      },
      {
        "id": "b",
        "text": "Hybrid cloud"
      },
      {
        "id": "c",
        "text": "Multicloud"
      },
      {
        "id": "d",
        "text": "On-premises"
      }
    ],
    "answer": "c",
    "explanation": "Multicloud means using more than one public cloud provider, for example to use different features or during a migration. Hybrid cloud combines private and public infrastructure. Tools such as Azure Arc can help manage public, private, hybrid, and multicloud environments together.",
    "learn": {
      "title": "Define cloud models",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/5-define-cloud-models"
    },
    "flavor": "Some caravans trade with two kingdoms at once. The bookkeeping is the hard part.",
    "technical": false
  },
  {
    "id": "cloud-26",
    "title": "Leave no lantern burning",
    "skill": "Describe sustainability considerations in the cloud",
    "type": "scenario",
    "prompt": "A development environment is used only during business hours but runs all week. Which change best supports both sustainability and cost goals?",
    "options": [
      {
        "id": "a",
        "text": "Move it to larger VMs so jobs finish sooner"
      },
      {
        "id": "b",
        "text": "Automatically shut it down overnight and at weekends"
      },
      {
        "id": "c",
        "text": "Duplicate it in a second region for safety"
      },
      {
        "id": "d",
        "text": "Leave it running so it starts faster on Monday"
      }
    ],
    "answer": "b",
    "explanation": "Cloud scale can improve utilisation, but only if teams match resources to demand. Shutting down unused resources, scaling down when demand drops, right-sizing, and monitoring usage reduce both waste and cost.",
    "learn": {
      "title": "Sustainability considerations in the cloud",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/5a-describe-sustainability-cloud"
    },
    "flavor": "",
    "technical": false
  }
];
