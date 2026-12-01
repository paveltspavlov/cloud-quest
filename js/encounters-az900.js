/* Generated from _src/ — edit the Python sources and run _src/build_data.py */
window.CloudQuestData = window.CloudQuestData || {};
window.CloudQuestData.encounters = window.CloudQuestData.encounters || {};
window.CloudQuestData.encounters["az900"] = [
  {
    "id": "az-01",
    "title": "A region on the map",
    "skill": "Describe Azure regions, region pairs, and sovereign regions",
    "type": "mc",
    "prompt": "Which description best fits an Azure region?",
    "options": [
      {
        "id": "a",
        "text": "A single datacenter building that hosts one customer's subscriptions"
      },
      {
        "id": "b",
        "text": "A geographical area containing at least one, and often several, datacenters that are close together and linked by a low-latency network"
      },
      {
        "id": "c",
        "text": "A physically separate group of datacenters inside one area, each with its own power, cooling, and networking"
      },
      {
        "id": "d",
        "text": "A logical folder that groups subscriptions so policies can be applied to them together"
      }
    ],
    "answer": "b",
    "explanation": "A region is a geographical area with one or more nearby datacenters on a low-latency network. When you deploy most resources you pick a region. Option c describes an availability zone, which sits inside a region. Option d describes a management group.",
    "learn": {
      "title": "Describe Azure physical infrastructure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/5-describe-azure-physical-infrastructure"
    },
    "flavor": "The Citadel is built in many lands. You need the right names for them.",
    "technical": false
  },
  {
    "id": "az-02",
    "title": "Paired for recovery",
    "skill": "Describe Azure regions, region pairs, and sovereign regions",
    "type": "mc",
    "prompt": "An architect wants to know what Azure region pairs offer. Which statement is accurate?",
    "options": [
      {
        "id": "a",
        "text": "Most regions are paired with another region in the same geography, usually at least 300 miles away. During a wide outage, recovery of one region in each pair is prioritised, and planned updates roll out to one region of the pair at a time"
      },
      {
        "id": "b",
        "text": "Each region is paired with a region on a different continent so that data always leaves the geography"
      },
      {
        "id": "c",
        "text": "A region pair is two availability zones in the same region that share one power supply, so they fail over together during maintenance"
      },
      {
        "id": "d",
        "text": "Region pairs are created by the customer when they deploy the same resource group to two regions, and Azure then replicates every resource automatically"
      }
    ],
    "answer": "a",
    "explanation": "Microsoft pairs most regions with another region in the same geography, at least 300 miles apart. Pairs get sequential platform updates and prioritised recovery. Data stays in the same geography for residency reasons, with Brazil South as a documented exception. Pairs are defined by Azure, not by customers.",
    "learn": {
      "title": "Describe Azure physical infrastructure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/5-describe-azure-physical-infrastructure"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-03",
    "title": "Sovereign regions",
    "skill": "Describe Azure regions, region pairs, and sovereign regions",
    "type": "mc",
    "prompt": "A US government agency must use Azure in a cloud instance that is isolated from the main public Azure for compliance reasons. What does it need?",
    "options": [
      {
        "id": "a",
        "text": "A zone-redundant region in the public cloud with geo-redundant storage enabled"
      },
      {
        "id": "b",
        "text": "A management group with a ReadOnly resource lock"
      },
      {
        "id": "c",
        "text": "A sovereign region, such as the US DoD Central, US Gov Virginia, or US Gov Iowa regions"
      },
      {
        "id": "d",
        "text": "A region pair in which both regions are in the same city"
      }
    ],
    "answer": "c",
    "explanation": "Sovereign regions are Azure instances isolated from the main instance of Azure, used for compliance or legal reasons. Examples are the US government regions and the China regions operated through a partnership with 21Vianet, where Microsoft does not maintain the datacenters directly.",
    "learn": {
      "title": "Describe Azure physical infrastructure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/5-describe-azure-physical-infrastructure"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-04",
    "title": "Availability zones",
    "skill": "Describe availability zones",
    "type": "mc",
    "prompt": "Which statement about availability zones is correct?",
    "options": [
      {
        "id": "a",
        "text": "Every Azure region supports availability zones, and each zone is in a different country"
      },
      {
        "id": "b",
        "text": "Availability zone-enabled regions have at least three zones. Each zone is one or more datacenters with independent power, cooling, and networking"
      },
      {
        "id": "c",
        "text": "An availability zone is a billing boundary inside a subscription, used to separate departmental costs"
      },
      {
        "id": "d",
        "text": "Zones are replicas of a region in its paired region, at least 300 miles away"
      }
    ],
    "answer": "b",
    "explanation": "Zones are physically separate locations inside one region, and zone-enabled regions have at least three. Not every region supports zones. You can pin a zonal resource (such as a VM) to one zone, or use zone-redundant services (such as zone-redundant storage) that replicate across zones for you.",
    "learn": {
      "title": "Describe Azure physical infrastructure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/5-describe-azure-physical-infrastructure"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-05",
    "title": "From building to estate",
    "skill": "Describe Azure datacenters",
    "type": "match",
    "prompt": "Match each Azure building block with the description that fits it.",
    "options": {
      "left": [
        {
          "id": "dc",
          "text": "Datacenter"
        },
        {
          "id": "az",
          "text": "Availability zone"
        },
        {
          "id": "reg",
          "text": "Region"
        },
        {
          "id": "geo",
          "text": "Geography"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "A geographical area with one or more datacenters linked by a low-latency network"
        },
        {
          "id": "r2",
          "text": "A facility with racks of servers, storage, and networking equipment"
        },
        {
          "id": "r3",
          "text": "One or more datacenters inside a region, isolated from other zones by independent power, cooling, and networking"
        },
        {
          "id": "r4",
          "text": "A larger market area, often a country, that contains one or more regions and preserves data-residency boundaries"
        }
      ]
    },
    "answer": {
      "dc": "r2",
      "az": "r3",
      "reg": "r1",
      "geo": "r4"
    },
    "explanation": "Datacenters hold the hardware. Zones group datacenters so one failure is less likely to take out everything. A region contains datacenters, and zones where supported. Geographies group regions, which matters for data residency.",
    "learn": {
      "title": "Describe Azure physical infrastructure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/5-describe-azure-physical-infrastructure"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-06",
    "title": "Resources and resource groups",
    "skill": "Describe Azure resources and resource groups",
    "type": "mc",
    "prompt": "A developer moves a storage account into a resource group named rg-quest. Which statement is true?",
    "options": [
      {
        "id": "a",
        "text": "The storage account can also stay in its old resource group at the same time"
      },
      {
        "id": "b",
        "text": "Resource groups can be nested, so rg-quest could sit inside another resource group"
      },
      {
        "id": "c",
        "text": "Deleting rg-quest leaves the storage account in place, because resources are independent of their group"
      },
      {
        "id": "d",
        "text": "The storage account can belong to only one resource group, and deleting rg-quest deletes everything in it"
      }
    ],
    "answer": "d",
    "explanation": "A resource belongs to exactly one resource group at a time, though it can be moved. Resource groups cannot be nested. Deleting a resource group deletes the resources inside it, which is why grouping by lifecycle, such as a temporary dev environment, is common.",
    "learn": {
      "title": "Describe Azure management infrastructure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/6-describe-azure-management-infrastructure"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-07",
    "title": "What a subscription is for",
    "skill": "Describe subscriptions",
    "type": "mc",
    "prompt": "A company wants separate invoices for its Research and Sales departments and different access rules for each. Which Azure construct is designed to be both a billing boundary and an access-control boundary?",
    "options": [
      {
        "id": "a",
        "text": "A subscription"
      },
      {
        "id": "b",
        "text": "A resource tag"
      },
      {
        "id": "c",
        "text": "An availability set"
      },
      {
        "id": "d",
        "text": "A virtual network"
      }
    ],
    "answer": "a",
    "explanation": "A subscription is a unit of management, billing, and scale. Each subscription gets its own billing reports and invoices, and access policies can be applied per subscription. Tags help analyse costs, but they do not create a separate billing or access boundary.",
    "learn": {
      "title": "Describe Azure management infrastructure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/6-describe-azure-management-infrastructure"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-08",
    "title": "Management groups",
    "skill": "Describe management groups",
    "type": "scenario",
    "prompt": "An organisation has 40 subscriptions. It wants every production subscription, now and in the future, to allow VMs only in two approved regions. What is the most efficient approach?",
    "options": [
      {
        "id": "a",
        "text": "Create a resource lock on each production resource group"
      },
      {
        "id": "b",
        "text": "Put the production subscriptions under a management group and assign the Azure Policy at that management group"
      },
      {
        "id": "c",
        "text": "Tag every VM with an approved-region tag and review the tags each month"
      },
      {
        "id": "d",
        "text": "Merge all 40 subscriptions into one subscription and use resource locks to block other regions"
      }
    ],
    "answer": "b",
    "explanation": "Management groups sit above subscriptions. A policy or RBAC assignment made on a management group is inherited by every subscription, resource group, and resource below it, including subscriptions added later. One directory can hold up to 10,000 management groups.",
    "learn": {
      "title": "Describe Azure management infrastructure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/6-describe-azure-management-infrastructure"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-09",
    "title": "The Azure hierarchy",
    "skill": "Describe the hierarchy of resource groups, subscriptions, and management groups",
    "type": "rank",
    "prompt": "Rank these Azure scopes from the broadest to the narrowest.",
    "options": [
      {
        "id": "mg",
        "text": "Management groups"
      },
      {
        "id": "sub",
        "text": "Subscriptions"
      },
      {
        "id": "rg",
        "text": "Resource groups"
      },
      {
        "id": "res",
        "text": "Resources"
      }
    ],
    "answer": [
      "mg",
      "sub",
      "rg",
      "res"
    ],
    "explanation": "Management groups contain subscriptions, subscriptions contain resource groups, and resource groups contain resources. Policy and RBAC assignments flow down this tree, so an assignment at a higher scope is inherited by everything beneath it.",
    "learn": {
      "title": "Describe Azure management infrastructure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/6-describe-azure-management-infrastructure"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-43",
    "title": "A rule on the whole hall",
    "skill": "Describe Azure resources and resource groups",
    "type": "mc",
    "prompt": "You apply an access setting at the resource-group level. What happens to the resources in that group?",
    "options": [
      {
        "id": "a",
        "text": "Only resources that already exist inherit it"
      },
      {
        "id": "b",
        "text": "Only resources created after the change inherit it"
      },
      {
        "id": "c",
        "text": "Existing resources and resources added later both inherit it"
      },
      {
        "id": "d",
        "text": "No resources inherit it until each one is updated by hand"
      }
    ],
    "answer": "c",
    "explanation": "Settings applied at a resource-group scope, such as role assignments or policies, apply to the resources already there and to resources added later. This is why a resource group is a convenient unit for managing related resources together.",
    "learn": {
      "title": "Describe Azure management infrastructure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/6-describe-azure-management-infrastructure"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-10",
    "title": "Three compute shapes",
    "skill": "Compare compute types, including containers, virtual machines, and functions",
    "type": "match",
    "prompt": "Match each workload with the Azure compute type that fits it most naturally.",
    "options": {
      "left": [
        {
          "id": "vm",
          "text": "A legacy app needs a custom OS configuration and full control of installed software"
        },
        {
          "id": "ctr",
          "text": "A packaged microservice should start in seconds and run the same way on any host"
        },
        {
          "id": "fn",
          "text": "A short piece of code should run only when a file lands in storage, with no servers to manage"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Azure Functions"
        },
        {
          "id": "r2",
          "text": "Azure Virtual Machines"
        },
        {
          "id": "r3",
          "text": "Containers (for example, Azure Container Instances)"
        }
      ]
    },
    "answer": {
      "vm": "r2",
      "ctr": "r3",
      "fn": "r1"
    },
    "explanation": "VMs are IaaS: you control the OS and everything on it. Containers package an app and its dependencies, are lightweight, and start quickly. Functions are serverless and event-driven: code runs when triggered and you pay for execution time.",
    "learn": {
      "title": "Describe Azure containers",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/5-containers"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-11",
    "title": "Scale sets and availability sets",
    "skill": "Describe virtual machine options, including Azure Virtual Machine Scale Sets and availability sets",
    "type": "mc",
    "prompt": "Which feature spreads a group of VMs across update domains and fault domains, so planned maintenance or one rack failure does not take every VM down at once?",
    "options": [
      {
        "id": "a",
        "text": "Azure Virtual Machine Scale Sets"
      },
      {
        "id": "b",
        "text": "Azure Virtual Desktop"
      },
      {
        "id": "c",
        "text": "An availability set"
      },
      {
        "id": "d",
        "text": "A management group"
      }
    ],
    "answer": "c",
    "explanation": "An availability set staggers updates across update domains and separates VMs across fault domains (power and network). Scale sets manage a group of identical, load-balanced VMs that can scale automatically with demand. Both improve resilience, but only availability sets are defined by update and fault domains.",
    "learn": {
      "title": "Describe Azure virtual machines",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/2-virtual-machines"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-12",
    "title": "Desktops from the cloud",
    "skill": "Describe virtual machine options, including Azure Virtual Desktop",
    "type": "scenario",
    "prompt": "A school wants students to reach a managed Windows desktop from personal laptops, with several users sharing one VM to save cost. Which service fits?",
    "options": [
      {
        "id": "a",
        "text": "Azure Virtual Desktop"
      },
      {
        "id": "b",
        "text": "Azure App Service"
      },
      {
        "id": "c",
        "text": "Azure Container Instances"
      },
      {
        "id": "d",
        "text": "Azure Functions"
      }
    ],
    "answer": "a",
    "explanation": "Azure Virtual Desktop delivers desktops and apps from the cloud to any device. It supports multi-session Windows 10 and Windows 11, so several users can share one VM. Data and apps stay off the student's device, and access can be protected with Microsoft Entra ID and multifactor authentication.",
    "learn": {
      "title": "Describe Azure Virtual Desktop",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/4-virtual-desktop"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-13",
    "title": "What a virtual machine needs",
    "skill": "Describe the resources required for virtual machines",
    "type": "multi",
    "prompt": "Which resources are part of provisioning an Azure virtual machine? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "A size (the vCPU and memory combination)"
      },
      {
        "id": "b",
        "text": "Storage disks for the OS and data"
      },
      {
        "id": "c",
        "text": "Networking, such as a virtual network and network interface"
      },
      {
        "id": "d",
        "text": "An ExpressRoute circuit to the on-premises network"
      },
      {
        "id": "e",
        "text": "A Microsoft Purview data map"
      }
    ],
    "answer": [
      "a",
      "b",
      "c"
    ],
    "explanation": "When you create a VM you choose a size, its disks, and networking (a virtual network, plus a public IP and port settings if you need them). ExpressRoute is an optional private connection to on-premises, and Purview is a data-governance service. Neither is needed to run a VM.",
    "learn": {
      "title": "Describe Azure virtual machines",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/2-virtual-machines"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-14",
    "title": "Where should this app live?",
    "skill": "Describe application hosting options, including web apps, containers, and virtual machines",
    "type": "scenario",
    "prompt": "A team has a web API written in Python. They want built-in scaling and do not want to patch an operating system. Which hosting option is the best fit?",
    "options": [
      {
        "id": "a",
        "text": "An Azure virtual machine with a web server they install themselves"
      },
      {
        "id": "b",
        "text": "Azure Kubernetes Service, which they configure and operate as a cluster"
      },
      {
        "id": "c",
        "text": "Azure App Service"
      },
      {
        "id": "d",
        "text": "Azure Virtual Desktop"
      }
    ],
    "answer": "c",
    "explanation": "Azure App Service is a PaaS host for web apps, APIs, WebJobs, and mobile back ends. It supports languages such as .NET, Java, Node.js, Python, and PHP, and handles infrastructure, scaling, and patching. VMs give more control but more work. AKS is powerful but adds cluster operations the team does not need.",
    "learn": {
      "title": "Describe application hosting options",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/7-describe-application-hosting-options"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-44",
    "title": "Containers at three sizes",
    "skill": "Compare compute types, including containers, virtual machines, and functions",
    "type": "match",
    "prompt": "Match each Azure container service with the description that fits it.",
    "options": {
      "left": [
        {
          "id": "aci",
          "text": "Azure Container Instances"
        },
        {
          "id": "aca",
          "text": "Azure Container Apps"
        },
        {
          "id": "aks",
          "text": "Azure Kubernetes Service"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "An orchestration service that manages the lifecycle of a large fleet of containers"
        },
        {
          "id": "r2",
          "text": "The fastest, simplest way to run a single container without managing VMs"
        },
        {
          "id": "r3",
          "text": "A PaaS container service that adds built-in load balancing and scaling"
        }
      ]
    },
    "answer": {
      "aci": "r2",
      "aca": "r3",
      "aks": "r1"
    },
    "explanation": "All three avoid managing VMs directly. Container Instances runs a container quickly with minimal setup. Container Apps adds load balancing and scaling for container-based apps. AKS orchestrates many containers, which suits complex microservice estates.",
    "learn": {
      "title": "Describe Azure containers",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/5-containers"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-45",
    "title": "Functions that remember",
    "skill": "Compare compute types, including containers, virtual machines, and functions",
    "type": "mc",
    "prompt": "An order workflow built on Azure Functions must keep track of its progress across several steps. What should the team know?",
    "options": [
      {
        "id": "a",
        "text": "Functions are stateless by default, but Durable Functions can pass context between steps to track state"
      },
      {
        "id": "b",
        "text": "Functions are always stateful, so no extra design is needed"
      },
      {
        "id": "c",
        "text": "Functions cannot be used for workflows. Only virtual machines can track state"
      },
      {
        "id": "d",
        "text": "State is kept automatically in a resource lock attached to the function"
      }
    ],
    "answer": "a",
    "explanation": "By default a function acts as if it restarts for each event. Durable Functions is the stateful option, where the runtime passes context through the function to track earlier activity. Either way it is serverless: you are billed for execution, not for idle servers.",
    "learn": {
      "title": "Describe Azure Functions",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/6-functions"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-46",
    "title": "Prebuilt, custom, or connected",
    "skill": "Describe AI, machine learning, and IoT/Edge services in Azure",
    "type": "match",
    "prompt": "Match each need with the Azure service category that the Learn module recommends for it.",
    "options": {
      "left": [
        {
          "id": "ai",
          "text": "Add speech or vision features to an app through an API, without training a model"
        },
        {
          "id": "ml",
          "text": "Build, train, and manage a custom machine learning model through its lifecycle"
        },
        {
          "id": "hub",
          "text": "Secure two-way messaging between the cloud and thousands of devices"
        },
        {
          "id": "edge",
          "text": "Run some analytics on devices close to where the data is produced"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Azure IoT Edge"
        },
        {
          "id": "r2",
          "text": "Azure AI services"
        },
        {
          "id": "r3",
          "text": "Azure IoT Hub"
        },
        {
          "id": "r4",
          "text": "Azure Machine Learning"
        }
      ]
    },
    "answer": {
      "ai": "r2",
      "ml": "r4",
      "hub": "r3",
      "edge": "r1"
    },
    "explanation": "The AZ-900 compute module (unit added March 2026) gives a simple pattern. Use prebuilt AI services for API-based features, Azure Machine Learning for custom model development, and IoT services for connected devices. IoT Hub handles device messaging, and IoT Edge moves workloads closer to devices. Azure IoT Central is a simpler SaaS option.",
    "learn": {
      "title": "Describe AI, machine learning, and IoT/Edge services in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/12a-describe-ai-ml-iot-edge-services"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-15",
    "title": "The purpose of a virtual network",
    "skill": "Describe virtual networking, including the purpose of Azure virtual networks and subnets",
    "type": "multi",
    "prompt": "Which capabilities do Azure virtual networks provide? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "Isolation and segmentation of resources, including subnets"
      },
      {
        "id": "b",
        "text": "Communication between Azure resources and with on-premises networks"
      },
      {
        "id": "c",
        "text": "Routing and filtering of network traffic"
      },
      {
        "id": "d",
        "text": "Automatic multifactor authentication for every user"
      },
      {
        "id": "e",
        "text": "Automatic cost budgets for each subnet"
      }
    ],
    "answer": [
      "a",
      "b",
      "c"
    ],
    "explanation": "Virtual networks let Azure resources talk to each other, the internet, and on-premises networks. They provide isolation and segmentation, routing, and traffic filtering (for example with network security groups). Sign-in controls belong to Microsoft Entra ID, and budgets belong to Cost Management.",
    "learn": {
      "title": "Describe Azure virtual networking",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-networking-services/2-virtual-network"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-16",
    "title": "Subnets, peering, and DNS",
    "skill": "Describe virtual networking, including subnets, peering, and Azure DNS",
    "type": "match",
    "prompt": "Match each networking feature with its purpose.",
    "options": {
      "left": [
        {
          "id": "subnet",
          "text": "Subnet"
        },
        {
          "id": "peer",
          "text": "Virtual network peering"
        },
        {
          "id": "dns",
          "text": "Azure DNS"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Hosts DNS domains so you manage records with the same credentials, billing, and tools as other Azure resources"
        },
        {
          "id": "r2",
          "text": "Divides a virtual network into smaller segments for grouping and isolation"
        },
        {
          "id": "r3",
          "text": "Connects two virtual networks so traffic between them stays on the Microsoft backbone"
        }
      ]
    },
    "answer": {
      "subnet": "r2",
      "peer": "r3",
      "dns": "r1"
    },
    "explanation": "Subnets segment a VNet. Peering links VNets, including across regions, and keeps traffic private on Microsoft's network. Azure DNS hosts your DNS zones on Azure infrastructure. It is not a domain registrar, so you buy the domain name elsewhere.",
    "learn": {
      "title": "Describe Azure DNS",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-networking-services/5-domain-name-system"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-17",
    "title": "VPN Gateway or ExpressRoute?",
    "skill": "Describe virtual networking, including Azure VPN Gateway and ExpressRoute",
    "type": "scenario",
    "prompt": "A bank needs connectivity from its datacenter to Azure that is private, does not cross the public internet, and offers predictable performance. Which service should it choose?",
    "options": [
      {
        "id": "a",
        "text": "A site-to-site VPN through Azure VPN Gateway"
      },
      {
        "id": "b",
        "text": "Azure ExpressRoute"
      },
      {
        "id": "c",
        "text": "Virtual network peering"
      },
      {
        "id": "d",
        "text": "Azure DNS private zones"
      }
    ],
    "answer": "b",
    "explanation": "ExpressRoute provides a private connection through a connectivity provider, so traffic does not travel over the public internet, with more reliability and predictable latency. A VPN Gateway sends encrypted traffic over the public internet. That is secure, but it does not meet the 'not over the internet' requirement.",
    "learn": {
      "title": "Describe Azure ExpressRoute",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-networking-services/4-expressroute"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-47",
    "title": "The shape of a gateway",
    "skill": "Describe virtual networking, including Azure VPN Gateway",
    "type": "mc",
    "prompt": "You need a VPN gateway that supports connections between virtual networks, point-to-site access, and several on-premises sites. Which gateway type is recommended?",
    "options": [
      {
        "id": "a",
        "text": "Policy-based"
      },
      {
        "id": "b",
        "text": "Zone-pinned"
      },
      {
        "id": "c",
        "text": "Route-based"
      },
      {
        "id": "d",
        "text": "Peering-based"
      }
    ],
    "answer": "c",
    "explanation": "Route-based VPN gateways use IP routing to decide which tunnel carries traffic. They are recommended for VNet-to-VNet, point-to-site, multisite, and coexistence with ExpressRoute. Policy-based gateways use static address-pair rules and suit simpler, older configurations.",
    "learn": {
      "title": "Describe Azure virtual private networks",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-networking-services/3-virtual-private-networks"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-18",
    "title": "Public and private endpoints",
    "skill": "Define public and private endpoints",
    "type": "mc",
    "prompt": "A storage account must be reachable only from inside a company's virtual network, using an address from that network. What should be configured?",
    "options": [
      {
        "id": "a",
        "text": "A private endpoint, which gives the service a private IP address from the virtual network"
      },
      {
        "id": "b",
        "text": "A public endpoint restricted with a longer, harder-to-guess DNS name"
      },
      {
        "id": "c",
        "text": "A resource tag named private=true, which Azure uses to hide the service from the internet"
      },
      {
        "id": "d",
        "text": "An availability set for the storage account"
      }
    ],
    "answer": "a",
    "explanation": "A public endpoint is reached through a public IP address. A private endpoint is a network interface with a private IP from your VNet, so traffic to the service stays on the private network and public access can be turned off.",
    "learn": {
      "title": "Describe Azure virtual networking",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-networking-services/2-virtual-network"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-19",
    "title": "Five storage services",
    "skill": "Compare Azure Storage services",
    "type": "match",
    "prompt": "Match each need with the Azure Storage service that fits it.",
    "options": {
      "left": [
        {
          "id": "blob",
          "text": "Store images, video, and backups, and support big data analytics"
        },
        {
          "id": "file",
          "text": "A managed SMB or NFS share that on-premises and cloud servers can mount"
        },
        {
          "id": "queue",
          "text": "Hold messages so one part of an app can hand work to another"
        },
        {
          "id": "disk",
          "text": "Block-level volumes attached to Azure VMs"
        },
        {
          "id": "table",
          "text": "A NoSQL store for structured, non-relational data"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Azure Disks"
        },
        {
          "id": "r2",
          "text": "Azure Tables"
        },
        {
          "id": "r3",
          "text": "Azure Blobs"
        },
        {
          "id": "r4",
          "text": "Azure Queues"
        },
        {
          "id": "r5",
          "text": "Azure Files"
        }
      ]
    },
    "answer": {
      "blob": "r3",
      "file": "r5",
      "queue": "r4",
      "disk": "r1",
      "table": "r2"
    },
    "explanation": "Blobs are massively scalable object storage for text and binary data, including analytics. Files provides managed shares over SMB or NFS. Queues pass messages between components. Disks are block storage for VMs. Tables store structured NoSQL data.",
    "learn": {
      "title": "Describe Azure storage services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-storage-services/4-describe-azure-storage-services"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-20",
    "title": "Hot, cool, cold, archive",
    "skill": "Describe storage tiers",
    "type": "rank",
    "prompt": "Rank these blob access tiers from the most frequently accessed data to the least frequently accessed data.",
    "options": [
      {
        "id": "hot",
        "text": "Hot"
      },
      {
        "id": "cool",
        "text": "Cool (stored for at least 30 days)"
      },
      {
        "id": "cold",
        "text": "Cold (stored for at least 90 days)"
      },
      {
        "id": "archive",
        "text": "Archive (stored for at least 180 days)"
      }
    ],
    "answer": [
      "hot",
      "cool",
      "cold",
      "archive"
    ],
    "explanation": "Hot is for frequent access. Cool, cold, and archive cost less to store but more to access, with minimum storage periods of 30, 90, and 180 days. Archive is offline and needs rehydration, which can take hours, before you read the data.",
    "learn": {
      "title": "Describe Azure storage services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-storage-services/4-describe-azure-storage-services"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-48",
    "title": "Where a tier can be set",
    "skill": "Describe storage tiers",
    "type": "mc",
    "prompt": "An administrator wants every new blob in a storage account to land in the archive tier by default. What will they find?",
    "options": [
      {
        "id": "a",
        "text": "This works, because all four tiers can be set as the account default"
      },
      {
        "id": "b",
        "text": "Archive cannot be the account-level default. Hot, cool, and cold can be set at account level, and archive is set per blob"
      },
      {
        "id": "c",
        "text": "Tiers can only be set at account level, never on a single blob"
      },
      {
        "id": "d",
        "text": "Archive is only available for Azure Files shares, so blob storage accounts cannot use it at all"
      }
    ],
    "answer": "b",
    "explanation": "Hot, cool, and cold can be set as the account default. All four tiers, including archive, can be set on individual blobs during or after upload. Lifecycle policies are a common way to move ageing blobs to cheaper tiers automatically.",
    "learn": {
      "title": "Describe Azure storage services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-storage-services/4-describe-azure-storage-services"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-21",
    "title": "Copies of your data",
    "skill": "Describe redundancy options",
    "type": "match",
    "prompt": "Match each redundancy option with how it stores copies.",
    "options": {
      "left": [
        {
          "id": "lrs",
          "text": "LRS"
        },
        {
          "id": "zrs",
          "text": "ZRS"
        },
        {
          "id": "grs",
          "text": "GRS"
        },
        {
          "id": "gzrs",
          "text": "GZRS"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Three copies across availability zones in the primary region, plus LRS copies in a secondary region"
        },
        {
          "id": "r2",
          "text": "Three copies within a single datacenter in the primary region"
        },
        {
          "id": "r3",
          "text": "Three copies across three availability zones in the primary region"
        },
        {
          "id": "r4",
          "text": "Three copies in one primary datacenter (LRS), copied asynchronously to a secondary region"
        }
      ]
    },
    "answer": {
      "lrs": "r2",
      "zrs": "r3",
      "grs": "r4",
      "gzrs": "r1"
    },
    "explanation": "LRS (at least 11 nines of durability) protects against drive and rack failure. ZRS (at least 12 nines) survives a zone outage. GRS and GZRS (at least 16 nines) add a secondary region. The RA- variants let you read from the secondary region before a failover.",
    "learn": {
      "title": "Describe Azure storage redundancy",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-storage-services/3-redundancy"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-49",
    "title": "Surviving the worst day",
    "skill": "Describe redundancy options",
    "type": "scenario",
    "prompt": "A records system must survive a zone outage in the primary region, survive a full regional outage, and let staff read data from the secondary region without waiting for a failover. Which option meets all three?",
    "options": [
      {
        "id": "a",
        "text": "LRS"
      },
      {
        "id": "b",
        "text": "ZRS"
      },
      {
        "id": "c",
        "text": "GRS"
      },
      {
        "id": "d",
        "text": "RA-GZRS"
      }
    ],
    "answer": "d",
    "explanation": "GZRS combines zone redundancy in the primary region with replication to a secondary region. The read-access variant (RA-GZRS) also lets you read from the secondary region at any time. ZRS alone does not cover a regional outage, and GRS keeps its primary copies in a single datacenter.",
    "learn": {
      "title": "Describe Azure storage redundancy",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-storage-services/3-redundancy"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-22",
    "title": "Accounts and types",
    "skill": "Describe storage account options and storage types",
    "type": "scenario",
    "prompt": "A team needs blobs, file shares, queues, and tables in one storage account for a typical workload. Which account type does Microsoft recommend for most scenarios?",
    "options": [
      {
        "id": "a",
        "text": "Premium page blobs"
      },
      {
        "id": "b",
        "text": "Standard general-purpose v2"
      },
      {
        "id": "c",
        "text": "Premium file shares"
      },
      {
        "id": "d",
        "text": "Premium block blobs"
      }
    ],
    "answer": "b",
    "explanation": "Standard general-purpose v2 supports blobs (including Data Lake Storage), files, queues, and tables, and is recommended for most scenarios. Premium types target specific high-performance needs, such as premium file shares when you need NFS in Azure Files. Every account name must be globally unique, because it forms part of the endpoint address.",
    "learn": {
      "title": "Describe Azure storage accounts",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-storage-services/2-accounts"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-23",
    "title": "Moving files into Azure",
    "skill": "Identify options for moving files, including AzCopy, Azure Storage Explorer, and Azure File Sync",
    "type": "match",
    "prompt": "Match each file-movement tool with the scenario it suits best.",
    "options": {
      "left": [
        {
          "id": "azcopy",
          "text": "Script a one-off bulk copy of blobs from the command line"
        },
        {
          "id": "explorer",
          "text": "Browse and upload files with a graphical app on Windows, macOS, or Linux"
        },
        {
          "id": "sync",
          "text": "Keep a Windows file server and an Azure file share in step, with local caching"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Azure File Sync"
        },
        {
          "id": "r2",
          "text": "AzCopy"
        },
        {
          "id": "r3",
          "text": "Azure Storage Explorer"
        }
      ]
    },
    "answer": {
      "azcopy": "r2",
      "explorer": "r3",
      "sync": "r1"
    },
    "explanation": "AzCopy is a command-line copy utility. It can sync in one direction only. Storage Explorer is a standalone GUI that uses AzCopy behind the scenes. Azure File Sync turns a Windows Server into a cache of an Azure file share and keeps the two synchronised in both directions.",
    "learn": {
      "title": "Identify Azure file movement options",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-storage-services/7-identify-azure-file-movement-options"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-24",
    "title": "Migrate, or ship a box?",
    "skill": "Describe migration options, including Azure Migrate and Azure Data Box",
    "type": "scenario",
    "prompt": "A film studio must move 60 TB of footage to Azure from a site with a slow, expensive internet link. Separately, IT wants to assess its servers before moving them. Which pairing is right?",
    "options": [
      {
        "id": "a",
        "text": "Azure File Sync for the footage, and Azure Advisor for the assessment"
      },
      {
        "id": "b",
        "text": "AzCopy over the existing link for the footage, and Microsoft Purview for the assessment"
      },
      {
        "id": "c",
        "text": "Azure Data Box for the footage, and Azure Migrate for discovering and assessing servers"
      },
      {
        "id": "d",
        "text": "Azure Migrate for the footage, and Azure Data Box for the server assessment"
      }
    ],
    "answer": "c",
    "explanation": "Data Box is a physical, ruggedised device that Microsoft ships to you for large offline transfers, which helps when bandwidth is limited. Azure Migrate is a hub with tools to discover, assess, and migrate on-premises servers, databases, and web apps.",
    "learn": {
      "title": "Identify Azure data migration options",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-storage-services/6-identify-azure-data-migration-options"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-25",
    "title": "Entra ID and Domain Services",
    "skill": "Describe directory services in Azure, including Microsoft Entra ID and Microsoft Entra Domain Services",
    "type": "scenario",
    "prompt": "A legacy app needs LDAP, Kerberos, and domain join to run in Azure, but the team does not want to deploy and patch domain controllers. Which service fits?",
    "options": [
      {
        "id": "a",
        "text": "Microsoft Entra Domain Services"
      },
      {
        "id": "b",
        "text": "Microsoft Entra Conditional Access"
      },
      {
        "id": "c",
        "text": "Azure Key Vault"
      },
      {
        "id": "d",
        "text": "Microsoft Entra External ID"
      }
    ],
    "answer": "a",
    "explanation": "Microsoft Entra Domain Services provides managed domain services such as domain join, group policy, LDAP, and Kerberos/NTLM authentication, without you running domain controllers. Microsoft Entra ID is the cloud identity service for sign-in to cloud apps. Domain Services adds classic domain features for older applications.",
    "learn": {
      "title": "Describe Azure directory services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/2-directory-services"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-26",
    "title": "How people sign in",
    "skill": "Describe authentication methods in Azure, including SSO, MFA, and passwordless",
    "type": "match",
    "prompt": "Match each sign-in approach with the description that fits it.",
    "options": {
      "left": [
        {
          "id": "sso",
          "text": "Single sign-on"
        },
        {
          "id": "mfa",
          "text": "Multifactor authentication"
        },
        {
          "id": "pwless",
          "text": "Passwordless (for example, FIDO2 security keys)"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Prompting for an extra form of identification, such as a code on a phone, during sign-in"
        },
        {
          "id": "r2",
          "text": "Removing the password and using a device-bound credential such as a hardware key, Windows Hello for Business, or the Authenticator app"
        },
        {
          "id": "r3",
          "text": "Signing in once with one identity to reach many apps and resources"
        }
      ]
    },
    "answer": {
      "sso": "r3",
      "mfa": "r1",
      "pwless": "r2"
    },
    "explanation": "SSO reduces the number of credentials people manage, but it is only as strong as the first sign-in. MFA adds a second factor (something you have or are). Passwordless options such as Windows Hello for Business, the Microsoft Authenticator app, and FIDO2 keys remove the password altogether.",
    "learn": {
      "title": "Describe Azure authentication methods",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/3-authentication-methods"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-27",
    "title": "People outside the directory",
    "skill": "Describe external identities in Azure",
    "type": "mc",
    "prompt": "A charity wants partner staff to sign in to its internal apps with their own work accounts, while the charity controls what they can reach. Which capability is designed for this?",
    "options": [
      {
        "id": "a",
        "text": "Azure Arc"
      },
      {
        "id": "b",
        "text": "Microsoft Entra Domain Services"
      },
      {
        "id": "c",
        "text": "Resource locks"
      },
      {
        "id": "d",
        "text": "Microsoft Entra External ID (B2B collaboration)"
      }
    ],
    "answer": "d",
    "explanation": "External identities let people outside your tenant, such as partners, vendors, or customers, use their own work, social, or other identities. B2B collaboration represents them as guest users in your directory. External ID for customers (formerly Azure AD B2C) covers consumer-facing apps.",
    "learn": {
      "title": "Describe Azure external identities",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/4-external-identities"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-28",
    "title": "If this, then that at sign-in",
    "skill": "Describe Microsoft Entra Conditional Access",
    "type": "scenario",
    "prompt": "Staff should be able to reach a finance app from the office with a normal sign-in, but must complete MFA when signing in from an unfamiliar location. Which feature evaluates those signals?",
    "options": [
      {
        "id": "a",
        "text": "Azure role-based access control"
      },
      {
        "id": "b",
        "text": "Microsoft Entra Conditional Access"
      },
      {
        "id": "c",
        "text": "Azure Policy"
      },
      {
        "id": "d",
        "text": "Microsoft Defender for Cloud"
      }
    ],
    "answer": "b",
    "explanation": "Conditional Access uses signals such as user, location, device, and application to decide whether to allow access, require MFA, or block. RBAC decides what someone can do after access is granted, and Azure Policy evaluates resource configuration, not sign-ins.",
    "learn": {
      "title": "Describe Azure Conditional Access",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/5-conditional-access"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-29",
    "title": "Who is allowed to do what",
    "skill": "Describe Azure role-based access control (RBAC)",
    "type": "mc",
    "prompt": "An engineer is given the Reader role on a subscription. Which statement about Azure RBAC is accurate?",
    "options": [
      {
        "id": "a",
        "text": "The Reader role applies only to the subscription object itself, not to resource groups inside it"
      },
      {
        "id": "b",
        "text": "RBAC roles are assigned to resources, and users inherit them only after signing out and in"
      },
      {
        "id": "c",
        "text": "The role applies at the subscription scope and is inherited by every resource group and resource beneath it"
      },
      {
        "id": "d",
        "text": "RBAC blocks the engineer even from reading resources until a resource lock is added"
      }
    ],
    "answer": "c",
    "explanation": "RBAC assigns a role to a security principal at a scope: management group, subscription, resource group, or resource. Child scopes inherit it. RBAC is enforced through Azure Resource Manager and uses an allow model, so permissions come from the roles you grant.",
    "learn": {
      "title": "Describe Azure role-based access control",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/6-role-based-access-control"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-50",
    "title": "Two roles at once",
    "skill": "Describe Azure role-based access control (RBAC)",
    "type": "mc",
    "prompt": "A user holds one RBAC role that allows reading a resource group and another role, on the same scope, that allows writing to it. What can the user do?",
    "options": [
      {
        "id": "a",
        "text": "Only read, because the most restrictive role wins"
      },
      {
        "id": "b",
        "text": "Read and write, because RBAC permissions from allow assignments add together"
      },
      {
        "id": "c",
        "text": "Only write, because the newest assignment replaces the older one"
      },
      {
        "id": "d",
        "text": "Nothing, because two roles on one scope cancel each other out"
      }
    ],
    "answer": "b",
    "explanation": "RBAC uses an allow model. If one assignment allows read and another allows write, the effective permissions are the union: read and write. That is why least privilege means reviewing every role a person holds, not just the most recent one.",
    "learn": {
      "title": "Describe Azure role-based access control",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/6-role-based-access-control"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-30",
    "title": "Assume breach",
    "skill": "Describe the concept of Zero Trust",
    "type": "mc",
    "prompt": "Which set of ideas describes the Zero Trust model?",
    "options": [
      {
        "id": "a",
        "text": "Trust devices on the corporate network and inspect only traffic from outside"
      },
      {
        "id": "b",
        "text": "Verify explicitly, use least-privilege access, and assume breach"
      },
      {
        "id": "c",
        "text": "Use one strong perimeter firewall so internal checks are unnecessary"
      },
      {
        "id": "d",
        "text": "Grant administrators permanent full access so they can respond quickly"
      }
    ],
    "answer": "b",
    "explanation": "Zero Trust assumes the worst. Authenticate and authorise using all available signals, limit access with just-in-time and just-enough access, and minimise blast radius by segmenting access and using end-to-end encryption. It replaces the older idea that anything inside the network perimeter is safe.",
    "learn": {
      "title": "Describe the Zero Trust model",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/7-describe-zero-trust-model"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-51",
    "title": "Walls within walls",
    "skill": "Describe the purpose of the defense-in-depth model",
    "type": "rank",
    "prompt": "Rank these defense-in-depth layers from the outermost (physical) layer to the innermost layer that protects the data itself.",
    "options": [
      {
        "id": "phys",
        "text": "Physical security"
      },
      {
        "id": "id",
        "text": "Identity and access"
      },
      {
        "id": "per",
        "text": "Perimeter"
      },
      {
        "id": "net",
        "text": "Network"
      },
      {
        "id": "comp",
        "text": "Compute"
      },
      {
        "id": "app",
        "text": "Application"
      },
      {
        "id": "data",
        "text": "Data"
      }
    ],
    "answer": [
      "phys",
      "id",
      "per",
      "net",
      "comp",
      "app",
      "data"
    ],
    "explanation": "Defense in depth stacks protection so a breach at one layer is slowed by the next. The order runs physical security, identity and access, perimeter (for example DDoS protection), network (segmentation), compute (securing VMs), application, and finally data at the centre.",
    "learn": {
      "title": "Describe defense-in-depth",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/8-describe-defense-depth"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-31",
    "title": "Defender for Cloud",
    "skill": "Describe the purpose of Microsoft Defender for Cloud",
    "type": "mc",
    "prompt": "A security team wants one service that assesses the security posture of Azure, on-premises, and AWS resources, gives a secure score, and raises threat alerts. Which service fits?",
    "options": [
      {
        "id": "a",
        "text": "Microsoft Defender for Cloud"
      },
      {
        "id": "b",
        "text": "Azure Advisor"
      },
      {
        "id": "c",
        "text": "Microsoft Purview"
      },
      {
        "id": "d",
        "text": "Azure Service Health"
      }
    ],
    "answer": "a",
    "explanation": "Defender for Cloud provides security posture management and threat protection across Azure, hybrid, and multicloud resources, including AWS and GCP. It groups recommendations into controls and calculates a secure score. Advisor also offers security recommendations, but it is a broader best-practice advisor, not a threat-protection service.",
    "learn": {
      "title": "Describe Microsoft Defender for Cloud",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/9-describe-microsoft-defender-for-cloud"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-52",
    "title": "A secret in the scroll",
    "skill": "Describe encryption and key management in Azure",
    "type": "scenario",
    "prompt": "A web app's database connection string is stored in its source code. What is the recommended Azure approach?",
    "options": [
      {
        "id": "a",
        "text": "Move the string into a resource tag on the web app so it is no longer stored in the code repository"
      },
      {
        "id": "b",
        "text": "Encrypt the source file with a password shared over email"
      },
      {
        "id": "c",
        "text": "Store the string in Azure Key Vault and have the app retrieve it at runtime using a managed identity"
      },
      {
        "id": "d",
        "text": "Put the string in an Azure Policy definition assigned to the web app's resource group"
      }
    ],
    "answer": "c",
    "explanation": "Azure Key Vault centrally stores secrets, encryption keys, and certificates, controls who can access them, and supports rotation and auditing. Retrieving secrets with a managed identity removes hard-coded credentials. This unit was added to the Learn identity module in March 2026.",
    "learn": {
      "title": "Describe encryption and key management in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/9a-describe-encryption-key-management"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-53",
    "title": "At rest and on the road",
    "skill": "Describe encryption and key management in Azure",
    "type": "tf",
    "prompt": "A strong security posture usually includes encryption at rest (data stored in disks, databases, and storage accounts) and encryption in transit (data moving between services and users), rather than only one of them.",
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
    "explanation": "Encryption at rest protects stored data. Encryption in transit protects data as it moves between tiers, APIs, and devices. Learn recommends both, with keys and secrets managed centrally, for example in Key Vault with rotation policies and alerts before keys expire.",
    "learn": {
      "title": "Describe encryption and key management in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/9a-describe-encryption-key-management"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-32",
    "title": "What drives an Azure bill",
    "skill": "Describe factors that can affect costs in Azure",
    "type": "multi",
    "prompt": "Which factors can change what you pay for Azure resources? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "The resource type and its settings, such as size and tier"
      },
      {
        "id": "b",
        "text": "The region where the resource is deployed"
      },
      {
        "id": "c",
        "text": "Outbound network traffic between billing zones"
      },
      {
        "id": "d",
        "text": "The number of tags attached to a resource"
      },
      {
        "id": "e",
        "text": "Whether you have committed to reserved capacity"
      }
    ],
    "answer": [
      "a",
      "b",
      "c",
      "e"
    ],
    "explanation": "Cost depends on the resource type and configuration, consumption (including reservations), region, network bandwidth between billing zones, subscription type, and Azure Marketplace purchases. Forgotten resources also keep billing. Tags are free metadata. They help you analyse costs but do not change prices.",
    "learn": {
      "title": "Describe factors that can affect costs in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/2-describe-factors-affect-costs-azure"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-33",
    "title": "Estimate first",
    "skill": "Explore the pricing calculator",
    "type": "mc",
    "prompt": "Before deploying anything, a startup wants to estimate the monthly cost of two VMs, a storage account, and outbound bandwidth in a chosen region. Which tool should it use?",
    "options": [
      {
        "id": "a",
        "text": "Microsoft Cost Management cost analysis"
      },
      {
        "id": "b",
        "text": "Azure Advisor"
      },
      {
        "id": "c",
        "text": "The Total Cost of Ownership (TCO) calculator"
      },
      {
        "id": "d",
        "text": "The Azure pricing calculator"
      }
    ],
    "answer": "d",
    "explanation": "The pricing calculator estimates the cost of resources you plan to provision, with options such as region, tier, and support. Cost Management analyses spending that has already happened. Learn notes that the TCO calculator has been retired, so it is no longer the answer for this kind of estimate.",
    "learn": {
      "title": "Explore the pricing calculator",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/3-compare-pricing-total-cost-of-ownership-calculators"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-54",
    "title": "Watch the treasury",
    "skill": "Describe cost management capabilities in Azure",
    "type": "scenario",
    "prompt": "A project lead wants an email when the team's resource-group spending reaches 80% of a monthly limit. What should be configured?",
    "options": [
      {
        "id": "a",
        "text": "A budget with a budget alert in Microsoft Cost Management"
      },
      {
        "id": "b",
        "text": "A Delete resource lock on the resource group"
      },
      {
        "id": "c",
        "text": "An Azure Monitor Application Insights instance"
      },
      {
        "id": "d",
        "text": "A credit alert, which every subscription type receives"
      }
    ],
    "answer": "a",
    "explanation": "In Cost Management you can create budgets by subscription, resource group, service type, and other criteria, and set alert thresholds. Budgets can also trigger automation. Credit alerts and department spending quota alerts are specific to Enterprise Agreement customers.",
    "learn": {
      "title": "Describe the Microsoft Cost Management tool",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/6-describe-azure-tool"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-34",
    "title": "Labels, not locks",
    "skill": "Describe the purpose of tags",
    "type": "tf",
    "prompt": "Resources automatically inherit the tags of their resource group or subscription, so you never need Azure Policy to apply tags consistently.",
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
    "answer": "false",
    "explanation": "Tags are name-value pairs for organising resources, for example by cost centre, environment, or owner. Resources do not inherit tags from their resource group or subscription. Azure Policy can require tags on new resources and reapply tags that were removed.",
    "learn": {
      "title": "Describe the purpose of tags",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/7-describe-purpose-of-tags"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-55",
    "title": "Commit, flex, or gamble",
    "skill": "Describe cost management capabilities in Azure",
    "type": "match",
    "prompt": "Match each workload with the cost-optimisation option that the Learn module suggests for it.",
    "options": {
      "left": [
        {
          "id": "res",
          "text": "A production database server that runs 24/7 on the same VM size for years"
        },
        {
          "id": "sp",
          "text": "Steady compute spend that moves between VM families and other compute services"
        },
        {
          "id": "spot",
          "text": "Batch rendering jobs that can restart if interrupted"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Spot Virtual Machines"
        },
        {
          "id": "r2",
          "text": "Reservations"
        },
        {
          "id": "r3",
          "text": "Azure savings plan for compute"
        }
      ]
    },
    "answer": {
      "res": "r2",
      "sp": "r3",
      "spot": "r1"
    },
    "explanation": "Reservations commit to specific capacity for one or three years and suit stable workloads. A savings plan commits to an hourly spend for one or three years, with flexibility across eligible compute. Spot VMs use spare capacity cheaply, but Azure can reclaim it, so they suit interruptible work.",
    "learn": {
      "title": "Describe cost optimization options in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/7a-describe-cost-optimization-options"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-35",
    "title": "Purview, Policy, locks, and trust",
    "skill": "Describe features and tools in Azure for governance and compliance",
    "type": "match",
    "prompt": "Match each governance need with the tool built for it.",
    "options": {
      "left": [
        {
          "id": "pv",
          "text": "Map data across on-premises, multicloud, and SaaS, classify sensitive data, and show lineage"
        },
        {
          "id": "pol",
          "text": "Prevent creation of resources that break a rule, and flag existing ones that do"
        },
        {
          "id": "lock",
          "text": "Stop anyone, even an Owner, from accidentally deleting a production resource"
        },
        {
          "id": "stp",
          "text": "Download Microsoft's audit reports and compliance documents for its cloud services"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Resource locks"
        },
        {
          "id": "r2",
          "text": "Microsoft Service Trust Portal"
        },
        {
          "id": "r3",
          "text": "Microsoft Purview"
        },
        {
          "id": "r4",
          "text": "Azure Policy"
        }
      ]
    },
    "answer": {
      "pv": "r3",
      "pol": "r4",
      "lock": "r1",
      "stp": "r2"
    },
    "explanation": "Purview covers data governance, risk, and compliance. Azure Policy enforces and audits resource rules and can remediate some issues. Locks guard against accidental deletion or change. The Service Trust Portal publishes Microsoft's security, privacy, and compliance documentation. It appears in the Learn module, although the current study guide lists only Purview, Policy, and locks.",
    "learn": {
      "title": "Describe the purpose of Microsoft Purview",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-features-tools-azure-for-governance-compliance/2-describe-purpose-microsoft-purview"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-56",
    "title": "Grouping the edicts",
    "skill": "Describe the purpose of Azure Policy",
    "type": "mc",
    "prompt": "A compliance team wants to track several related policy definitions as one goal, such as 'monitor security baselines', and assign them together. What should it use?",
    "options": [
      {
        "id": "a",
        "text": "A resource lock"
      },
      {
        "id": "b",
        "text": "A Policy initiative"
      },
      {
        "id": "c",
        "text": "A management group tag"
      },
      {
        "id": "d",
        "text": "An ARM template output"
      }
    ],
    "answer": "b",
    "explanation": "An initiative groups related policy definitions so you can assign and track compliance for a larger goal. Policies and initiatives can be assigned at any scope and are inherited. Some policies can also remediate non-compliant resources automatically, such as adding a missing tag.",
    "learn": {
      "title": "Describe the purpose of Azure Policy",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-features-tools-azure-for-governance-compliance/3-describe-purpose-azure-policy"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-57",
    "title": "The two kinds of lock",
    "skill": "Describe the purpose of resource locks",
    "type": "scenario",
    "prompt": "Admins must still be able to change settings on a key vault, but nobody should be able to delete it by accident. Which lock fits, and what does an Owner do to delete it later?",
    "options": [
      {
        "id": "a",
        "text": "ReadOnly lock. An Owner can delete the vault anyway, because locks do not apply to Owners"
      },
      {
        "id": "b",
        "text": "Delete lock. An Owner can delete the vault anyway, because locks do not apply to Owners"
      },
      {
        "id": "c",
        "text": "ReadOnly lock. The Owner must first remove the lock, then delete the vault"
      },
      {
        "id": "d",
        "text": "Delete lock. The Owner must first remove the lock, then delete the vault"
      }
    ],
    "answer": "d",
    "explanation": "A Delete lock allows reading and modifying but blocks deletion. A ReadOnly lock blocks both changes and deletion, much like restricting everyone to the Reader role. Locks apply regardless of RBAC, so even an Owner must remove the lock before deleting.",
    "learn": {
      "title": "Describe the purpose of resource locks",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-features-tools-azure-for-governance-compliance/4-describe-purpose-resource-locks"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-36",
    "title": "The portal and the shells",
    "skill": "Describe the Azure portal, Azure Cloud Shell, Azure CLI, and Azure PowerShell",
    "type": "mc",
    "prompt": "Which statement about Azure management tools is accurate?",
    "options": [
      {
        "id": "a",
        "text": "Azure Cloud Shell runs in the browser with nothing to install, and supports both Azure PowerShell and the Azure CLI (Bash)"
      },
      {
        "id": "b",
        "text": "The Azure CLI can only be used inside the Azure portal"
      },
      {
        "id": "c",
        "text": "Azure PowerShell and the Azure CLI manage different sets of resources, so most teams need both"
      },
      {
        "id": "d",
        "text": "The Azure portal is the only tool that can create resources. Scripts can only read them"
      }
    ],
    "answer": "a",
    "explanation": "The portal is a web UI for building, managing, and monitoring resources. Cloud Shell is a browser-based shell with your choice of PowerShell or Bash. The Azure CLI and Azure PowerShell are functionally equivalent and differ mainly in command syntax, and both can be installed locally or used in Cloud Shell.",
    "learn": {
      "title": "Describe tools for interacting with Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-features-tools-manage-deploy-azure-resources/2-describe-interacting-azure"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-37",
    "title": "One pane over many lands",
    "skill": "Describe the purpose of Azure Arc",
    "type": "scenario",
    "prompt": "A company runs servers on-premises and Kubernetes clusters in another cloud. It wants to manage and govern them with Azure Policy and Azure tools, as if they ran in Azure. Which service fits?",
    "options": [
      {
        "id": "a",
        "text": "Azure Migrate"
      },
      {
        "id": "b",
        "text": "Azure Arc"
      },
      {
        "id": "c",
        "text": "Azure ExpressRoute"
      },
      {
        "id": "d",
        "text": "Microsoft Entra Domain Services"
      }
    ],
    "answer": "b",
    "explanation": "Azure Arc projects non-Azure resources (servers, Kubernetes clusters, and databases) into Azure Resource Manager, so you can manage, govern, and monitor them consistently. Azure Migrate moves workloads into Azure. Arc manages them where they already are.",
    "learn": {
      "title": "Describe the purpose of Azure Arc",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-features-tools-manage-deploy-azure-resources/3-describe-purpose-of-azure-arc"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-38",
    "title": "Resource Manager and templates",
    "skill": "Describe Azure Resource Manager (ARM) and ARM templates",
    "type": "mc",
    "prompt": "Which statement about Azure Resource Manager and ARM templates is accurate?",
    "options": [
      {
        "id": "a",
        "text": "ARM is used only by the portal. The CLI, PowerShell, and SDKs call each resource provider directly and bypass it"
      },
      {
        "id": "b",
        "text": "ARM templates are imperative scripts that must list every API call in order"
      },
      {
        "id": "c",
        "text": "ARM templates must be written in Bicep, and JSON templates are no longer accepted"
      },
      {
        "id": "d",
        "text": "Every request from the portal, CLI, PowerShell, or SDKs goes through ARM, and ARM templates declare the desired end state in JSON"
      }
    ],
    "answer": "d",
    "explanation": "ARM is the deployment and management service for Azure. All tools go through the same API, so results and capabilities are consistent. ARM templates are declarative JSON: you describe what you want and ARM handles the order and dependencies. Bicep is a simpler declarative language that deploys through ARM.",
    "learn": {
      "title": "Describe Azure Resource Manager and ARM templates",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-features-tools-manage-deploy-azure-resources/4-describe-azure-resource-manager-azure-arm-templates"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-58",
    "title": "Infrastructure written down",
    "skill": "Describe infrastructure as code (IaC)",
    "type": "mc",
    "prompt": "A team wants to create identical test and production environments repeatedly from files kept in source control. Which pair of tools implements this infrastructure-as-code approach in Azure?",
    "options": [
      {
        "id": "a",
        "text": "Azure Policy and Azure Arc"
      },
      {
        "id": "b",
        "text": "Azure Monitor and Log Analytics"
      },
      {
        "id": "c",
        "text": "Bicep files and ARM templates"
      },
      {
        "id": "d",
        "text": "Resource locks and tags"
      }
    ],
    "answer": "c",
    "explanation": "Infrastructure as code manages infrastructure through code and templates instead of manual clicks. ARM templates (JSON) and Bicep (a simpler syntax) are declarative and idempotent, so you can deploy them repeatedly with the same result. Bicep also supports reusable modules.",
    "learn": {
      "title": "Describe Azure Resource Manager and ARM templates",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-features-tools-manage-deploy-azure-resources/4-describe-azure-resource-manager-azure-arm-templates"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-39",
    "title": "The advisor's five scrolls",
    "skill": "Describe the purpose of Azure Advisor",
    "type": "mc",
    "prompt": "Azure Advisor groups its recommendations into five categories. Which of these is NOT one of them?",
    "options": [
      {
        "id": "a",
        "text": "Reliability"
      },
      {
        "id": "b",
        "text": "Operational excellence"
      },
      {
        "id": "c",
        "text": "Data lineage"
      },
      {
        "id": "d",
        "text": "Cost"
      }
    ],
    "answer": "c",
    "explanation": "Advisor's categories are reliability, security, performance, operational excellence, and cost. Each recommendation suggests an action you can take, postpone, or dismiss. Data lineage belongs to Microsoft Purview.",
    "learn": {
      "title": "Describe the purpose of Azure Advisor",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-monitoring-tools-azure/2-describe-purpose-of-azure-advisor"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-59",
    "title": "Three views of health",
    "skill": "Describe Azure Service Health",
    "type": "match",
    "prompt": "Match each part of Azure Service Health with what it shows.",
    "options": {
      "left": [
        {
          "id": "status",
          "text": "Azure status"
        },
        {
          "id": "sh",
          "text": "Service health"
        },
        {
          "id": "rh",
          "text": "Resource health"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "The health of one specific resource, such as a single VM, and whether a problem is on Azure's side"
        },
        {
          "id": "r2",
          "text": "A global view of Azure health across all services and regions"
        },
        {
          "id": "r3",
          "text": "A personalised view of the services and regions you use, including incidents and planned maintenance"
        }
      ]
    },
    "answer": {
      "status": "r2",
      "sh": "r3",
      "rh": "r1"
    },
    "explanation": "Azure status is the broad, public view. Service health narrows it to the services and regions you use and can send alerts. Resource health zooms in on individual resources. Together they help you tell a platform incident from a problem in your own configuration.",
    "learn": {
      "title": "Describe Azure Service Health",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-monitoring-tools-azure/3-describe-azure-service-health"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-40",
    "title": "Azure Monitor's toolkit",
    "skill": "Describe Azure Monitor, including Log Analytics, alerts, and Application Insights",
    "type": "match",
    "prompt": "Match each Azure Monitor feature with its purpose.",
    "options": {
      "left": [
        {
          "id": "la",
          "text": "Log Analytics"
        },
        {
          "id": "alerts",
          "text": "Azure Monitor alerts"
        },
        {
          "id": "ai",
          "text": "Application Insights"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Watches web application performance and usage, such as request rates, response times, and failures"
        },
        {
          "id": "r2",
          "text": "Lets you write and run queries against the data Azure Monitor collects"
        },
        {
          "id": "r3",
          "text": "Notifies you, or triggers an automated action, when a metric or log condition is met"
        }
      ]
    },
    "answer": {
      "la": "r2",
      "alerts": "r3",
      "ai": "r1"
    },
    "explanation": "Azure Monitor collects metrics and logs from Azure, on-premises, and other clouds. Log Analytics is where you query that data. Alerts act when conditions are met, through action groups. Application Insights monitors apps wherever they run, through an SDK or an agent.",
    "learn": {
      "title": "Describe Azure Monitor",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-monitoring-tools-azure/4-describe-azure-monitor"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-41",
    "title": "Paying for what you run",
    "skill": "Describe the consumption-based model and serverless",
    "type": "scenario",
    "prompt": "A small team runs an Azure Functions app that processes uploads a few hundred times a day. What best describes how they pay for compute under the consumption-based model?",
    "options": [
      {
        "id": "a",
        "text": "They buy servers up front and depreciate them as a capital expense"
      },
      {
        "id": "b",
        "text": "They pay for execution as the code runs, with no charge for idle servers they never manage"
      },
      {
        "id": "c",
        "text": "They pay a fixed price per region, whatever the usage"
      },
      {
        "id": "d",
        "text": "They pay per tag attached to the function app"
      }
    ],
    "answer": "b",
    "explanation": "The consumption-based model is operational expenditure: no upfront infrastructure cost, pay for what you use, and stop paying when you stop. Serverless services such as Azure Functions go further by charging for execution while the platform manages the servers.",
    "learn": {
      "title": "Describe the consumption-based model",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/6-describe-consumption-based-model"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-42",
    "title": "IaaS, PaaS, and SaaS on Azure",
    "skill": "Identify appropriate use cases for each cloud service type (IaaS, PaaS, and SaaS)",
    "type": "match",
    "prompt": "Match each scenario with the cloud service type it most clearly represents.",
    "options": {
      "left": [
        {
          "id": "lift",
          "text": "Lift-and-shift an on-premises server to an Azure VM with minimal changes"
        },
        {
          "id": "dev",
          "text": "Developers deploy code to a managed platform that handles the OS and runtime"
        },
        {
          "id": "fin",
          "text": "Staff use a finished expense-tracking application through the browser"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "SaaS"
        },
        {
          "id": "r2",
          "text": "IaaS"
        },
        {
          "id": "r3",
          "text": "PaaS"
        }
      ]
    },
    "answer": {
      "lift": "r2",
      "dev": "r3",
      "fin": "r1"
    },
    "explanation": "IaaS gives the most control and the most customer responsibility, which suits lift-and-shift migrations and testing. PaaS suits development frameworks and analytics, where you focus on code and data. SaaS is a complete application, such as email, finance tools, or messaging.",
    "learn": {
      "title": "Describe Infrastructure as a Service",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-service-types/2-describe-infrastructure-service"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-60",
    "title": "Half here, half there",
    "skill": "Identify appropriate use cases for each cloud model",
    "type": "scenario",
    "prompt": "A clinic must keep its patient database in its own datacenter for regulatory reasons, but wants its public booking site to scale in Azure during busy seasons. Which cloud model describes this design?",
    "options": [
      {
        "id": "a",
        "text": "Public cloud only"
      },
      {
        "id": "b",
        "text": "Private cloud only"
      },
      {
        "id": "c",
        "text": "Hybrid cloud"
      },
      {
        "id": "d",
        "text": "Sovereign region"
      }
    ],
    "answer": "c",
    "explanation": "A hybrid cloud combines private infrastructure with public cloud in one interconnected environment. It suits cases where some data must stay on-premises while other workloads benefit from public-cloud scale. Multicloud, by contrast, means using more than one public cloud provider.",
    "learn": {
      "title": "Define cloud models",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/5-define-cloud-models"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-61",
    "title": "Up, or out?",
    "skill": "Describe the benefits of high availability and scalability in the cloud",
    "type": "mc",
    "prompt": "During a festival, an Azure web tier goes from two VM instances to eight, then back to two afterwards. What kind of scaling is this?",
    "options": [
      {
        "id": "a",
        "text": "Horizontal scaling (scaling out and in)"
      },
      {
        "id": "b",
        "text": "Vertical scaling (scaling up and down)"
      },
      {
        "id": "c",
        "text": "Geo-redundant scaling"
      },
      {
        "id": "d",
        "text": "Predictable pricing"
      }
    ],
    "answer": "a",
    "explanation": "Adding or removing instances is horizontal scaling. Changing the CPU or memory of an existing instance is vertical scaling. Elastic, automatic scaling lets you meet demand without paying for peak capacity all year.",
    "learn": {
      "title": "High availability and scalability in the cloud",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/2-high-availability-scalability-cloud"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-62",
    "title": "Two kinds of predictable",
    "skill": "Describe the benefits of reliability and predictability in the cloud",
    "type": "match",
    "prompt": "Match each statement with the cloud benefit it illustrates.",
    "options": {
      "left": [
        {
          "id": "rel",
          "text": "A workload keeps running after a datacenter failure because it is deployed across regions"
        },
        {
          "id": "perf",
          "text": "Autoscaling and load balancing keep response times steady as users arrive"
        },
        {
          "id": "cost",
          "text": "Teams forecast spend using pricing tools and usage tracking"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Cost predictability"
        },
        {
          "id": "r2",
          "text": "Reliability"
        },
        {
          "id": "r3",
          "text": "Performance predictability"
        }
      ]
    },
    "answer": {
      "rel": "r2",
      "perf": "r3",
      "cost": "r1"
    },
    "explanation": "Reliability is the ability to recover from failures and keep working, helped by a decentralised design across regions. Predictability has two sides in Learn: performance (autoscaling, load balancing, high availability) and cost (tracking usage, analysing data, and forecasting).",
    "learn": {
      "title": "Reliability and predictability in the cloud",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/3-reliability-predictability-cloud"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-63",
    "title": "A lighter footprint",
    "skill": "Describe sustainability considerations in the cloud",
    "type": "multi",
    "prompt": "Which practices support both sustainability and cost efficiency in Azure? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "Automatically shut down dev VMs overnight and at weekends"
      },
      {
        "id": "b",
        "text": "Scale resources down when demand drops"
      },
      {
        "id": "c",
        "text": "Right-size over-provisioned resources and monitor usage trends"
      },
      {
        "id": "d",
        "text": "Run every workload at peak capacity all year to be safe"
      },
      {
        "id": "e",
        "text": "Keep idle resources allocated in case they are needed later"
      }
    ],
    "answer": [
      "a",
      "b",
      "c"
    ],
    "explanation": "The sustainability unit (added to the AZ-900 Learn path in March 2026) ties sustainability to good operations: right-size, automate shutdown of unused resources, scale with demand, and keep monitoring and optimising. Always-on peak capacity and idle allocations waste energy and money. This unit is in the Learn path but is not a separate bullet in the July 2026 study guide.",
    "learn": {
      "title": "Sustainability considerations in the cloud",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/5a-describe-sustainability-cloud"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-64",
    "title": "Managed from anywhere",
    "skill": "Describe the benefits of manageability and of security and governance in the cloud",
    "type": "match",
    "prompt": "Match each example with the cloud benefit it shows.",
    "options": {
      "left": [
        {
          "id": "of",
          "text": "Resources scale automatically and are monitored with alerts"
        },
        {
          "id": "in",
          "text": "Admins deploy through the portal, CLI, APIs, or PowerShell"
        },
        {
          "id": "gov",
          "text": "Templates and policies keep deployments in line with company standards"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Management of the cloud (managing the resources themselves)"
        },
        {
          "id": "r2",
          "text": "Governance"
        },
        {
          "id": "r3",
          "text": "Management in the cloud (the interfaces you use)"
        }
      ]
    },
    "answer": {
      "of": "r1",
      "in": "r3",
      "gov": "r2"
    },
    "explanation": "Learn splits manageability in two. Management of the cloud covers automatic scaling, templates, monitoring, and alerts. Management in the cloud covers the interfaces you use: portal, CLI, APIs, and PowerShell. Governance uses templates and policies to keep deployments compliant.",
    "learn": {
      "title": "Manageability in the cloud",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/5-manageability-cloud"
    },
    "flavor": "",
    "technical": false
  }
];
