/* Generated from _src/ — edit the Python sources and run _src/build_data.py */
window.CloudQuestData = window.CloudQuestData || {};
window.CloudQuestData.encounters = window.CloudQuestData.encounters || {};
window.CloudQuestData.encounters["az900"] = [
  {
    "id": "az-01",
    "title": "A region on the map",
    "skill": "Describe Azure regions, region pairs, and sovereign regions",
    "type": "mc",
    "prompt": "In Azure, what is a region?",
    "options": [
      {
        "id": "a",
        "text": "A set of datacenters deployed within a latency-defined perimeter and connected through a dedicated regional network"
      },
      {
        "id": "b",
        "text": "A single hard drive in one rack"
      },
      {
        "id": "c",
        "text": "A customer's home Wi-Fi name"
      },
      {
        "id": "d",
        "text": "A tag you must paste into every virtual machine password"
      }
    ],
    "answer": "a",
    "explanation": "An Azure region is a geographic area that contains one or more datacenters, close enough to be treated as one location for deploying resources. When you create many services you choose a region, which affects latency, pricing, service availability, and data residency.",
    "learn": {
      "title": "Describe the core architectural components of Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/"
    },
    "flavor": "The Citadel is built in many lands. You need the right names for them.",
    "technical": false
  },
  {
    "id": "az-02",
    "title": "Paired for recovery",
    "skill": "Describe Azure regions, region pairs, and sovereign regions",
    "type": "mc",
    "prompt": "What is an Azure region pair?",
    "options": [
      {
        "id": "a",
        "text": "Two subscriptions that always share one invoice, wherever they are"
      },
      {
        "id": "b",
        "text": "Two Azure regions in the same geography that Microsoft pairs together for reliability, so some services can replicate between them and recovery can be prioritised if one region has a major outage"
      },
      {
        "id": "c",
        "text": "Two virtual machines that must have the same name"
      },
      {
        "id": "d",
        "text": "A pairing of Azure with a single on-premises laptop"
      }
    ],
    "answer": "b",
    "explanation": "Most Azure regions are paired with another region in the same geography. The pair supports geo-redundant services and is used in Microsoft's recovery planning. You should still design your own backup and failover; a region pair is not a complete disaster-recovery plan on its own.",
    "learn": {
      "title": "Describe the core architectural components of Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-03",
    "title": "Sovereign regions",
    "skill": "Describe Azure regions, region pairs, and sovereign regions",
    "type": "mc",
    "prompt": "What are Azure sovereign regions?",
    "options": [
      {
        "id": "a",
        "text": "Ordinary public regions with a more expensive support plan"
      },
      {
        "id": "b",
        "text": "Isolated Azure cloud instances for specific national or compliance needs, such as Azure Government and Azure operated by 21Vianet in China"
      },
      {
        "id": "c",
        "text": "Regions that only host virtual networks and nothing else"
      },
      {
        "id": "d",
        "text": "A marketing name for availability zones"
      }
    ],
    "answer": "b",
    "explanation": "Sovereign regions are separate Azure cloud instances, isolated from the main public Azure cloud, for particular government or country requirements. Examples include Azure Government and Microsoft Azure operated by 21Vianet in China. They are not just a pricing tier of the public cloud.",
    "learn": {
      "title": "Describe the core architectural components of Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-04",
    "title": "Availability zones",
    "skill": "Describe availability zones",
    "type": "mc",
    "prompt": "What is an availability zone in Azure?",
    "options": [
      {
        "id": "a",
        "text": "A physically separate location within an Azure region, made up of one or more datacenters with independent power, cooling, and networking"
      },
      {
        "id": "b",
        "text": "A country border that Azure cannot cross"
      },
      {
        "id": "c",
        "text": "A type of storage account used only for music files"
      },
      {
        "id": "d",
        "text": "The name of the Azure mobile app"
      }
    ],
    "answer": "a",
    "explanation": "Availability zones protect you from a datacenter-level failure inside a region. Not every region has them. You can deploy resources zonally (in a specific zone) or as zone-redundant (spread across zones), depending on the service.",
    "learn": {
      "title": "Describe the core architectural components of Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-05",
    "title": "From building to estate",
    "skill": "Describe Azure datacenters",
    "type": "match",
    "prompt": "Match each Azure building block with the scale it describes.",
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
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "A geographic area you choose when you deploy many Azure resources"
        },
        {
          "id": "r2",
          "text": "A physical facility that houses servers, storage, and networking equipment"
        },
        {
          "id": "r3",
          "text": "One or more datacenters in a region with independent power, cooling, and networking"
        }
      ]
    },
    "answer": {
      "dc": "r2",
      "az": "r3",
      "reg": "r1"
    },
    "explanation": "A datacenter is a physical building (or facility) full of hardware. An availability zone groups one or more datacenters so they fail more independently. A region is the larger geographic area that may contain several zones.",
    "learn": {
      "title": "Describe the core architectural components of Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-06",
    "title": "Resources and resource groups",
    "skill": "Describe Azure resources and resource groups",
    "type": "mc",
    "prompt": "Which statement about Azure resources and resource groups is correct?",
    "options": [
      {
        "id": "a",
        "text": "A resource is a single manageable item (such as a virtual machine or a storage account). A resource group is a logical container for resources that you want to manage together."
      },
      {
        "id": "b",
        "text": "A resource group can exist only inside a virtual machine"
      },
      {
        "id": "c",
        "text": "Each resource must belong to at least four resource groups at the same time"
      },
      {
        "id": "d",
        "text": "Resource groups store only invoices, never deployed services"
      }
    ],
    "answer": "a",
    "explanation": "Everything you create in Azure is a resource. Each resource lives in exactly one resource group. A resource group's region is the location of its metadata; the resources inside it can be in different regions. Deleting a resource group deletes the resources in it, so grouping by lifecycle is a common practice.",
    "learn": {
      "title": "Describe the core architectural components of Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-07",
    "title": "What a subscription is for",
    "skill": "Describe subscriptions",
    "type": "mc",
    "prompt": "What is an Azure subscription primarily used for?",
    "options": [
      {
        "id": "a",
        "text": "It is only a decorative badge in the portal"
      },
      {
        "id": "b",
        "text": "It is a billing boundary and a scale/access boundary: resources are billed to a subscription, and quotas and role assignments can be applied at that scope"
      },
      {
        "id": "c",
        "text": "It replaces the need for an Azure account or an identity"
      },
      {
        "id": "d",
        "text": "It is a physical network cable Microsoft posts to you"
      }
    ],
    "answer": "b",
    "explanation": "An Azure subscription is where billing happens and where many quotas apply. An account can have more than one subscription — for example to separate departments or environments. Identities still come from Microsoft Entra ID; the subscription does not replace sign-in.",
    "learn": {
      "title": "Describe the core architectural components of Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-08",
    "title": "Management groups",
    "skill": "Describe management groups",
    "type": "mc",
    "prompt": "Why would an organization use Azure management groups?",
    "options": [
      {
        "id": "a",
        "text": "To organise subscriptions in a hierarchy and apply policy or access rules to many subscriptions at once"
      },
      {
        "id": "b",
        "text": "To replace resource groups with a type of virtual machine"
      },
      {
        "id": "c",
        "text": "To host a public website without a subscription"
      },
      {
        "id": "d",
        "text": "To turn off billing in all regions automatically"
      }
    ],
    "answer": "a",
    "explanation": "Management groups sit above subscriptions. You can group subscriptions (for example by department) and then assign Azure Policy or role-based access control at the management-group scope so the rules inherit downwards. Every Azure AD (Entra) tenant has a top-level root management group.",
    "learn": {
      "title": "Describe the core architectural components of Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-09",
    "title": "The Azure hierarchy",
    "skill": "Describe the hierarchy of resource groups, subscriptions, and management groups",
    "type": "rank",
    "prompt": "Rank these Azure scopes from the highest (broadest) level to the lowest.",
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
    "explanation": "The usual hierarchy is management groups, then subscriptions, then resource groups, then resources. Policies and role assignments set at a higher scope can apply to what sits below. Resources never contain subscriptions.",
    "learn": {
      "title": "Describe the core architectural components of Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-10",
    "title": "Three compute shapes",
    "skill": "Compare compute types, including containers, virtual machines, and functions",
    "type": "match",
    "prompt": "Match each Azure compute type with the description that fits it best.",
    "options": {
      "left": [
        {
          "id": "vm",
          "text": "Virtual machine"
        },
        {
          "id": "ctr",
          "text": "Container"
        },
        {
          "id": "fn",
          "text": "Azure Functions"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "A serverless way to run a piece of code on an event, without you managing a server"
        },
        {
          "id": "r2",
          "text": "A complete computer you manage, including the operating system, running on Azure hardware"
        },
        {
          "id": "r3",
          "text": "A lightweight, packaged app and its dependencies that shares a host OS kernel"
        }
      ]
    },
    "answer": {
      "vm": "r2",
      "ctr": "r3",
      "fn": "r1"
    },
    "explanation": "Virtual machines give you an OS you control. Containers package an application so it can run consistently on a host, with less overhead than a full VM. Azure Functions is a serverless compute service: you publish code and the platform runs it when an event happens.",
    "learn": {
      "title": "Describe Azure compute services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-11",
    "title": "Scale sets and availability sets",
    "skill": "Describe virtual machine options",
    "type": "mc",
    "prompt": "Which statement correctly contrasts Azure Virtual Machine Scale Sets and availability sets?",
    "options": [
      {
        "id": "a",
        "text": "A scale set creates and manages a group of identical VMs that can autoscale; an availability set places VMs across fault and update domains to reduce downtime during hardware failure or host updates"
      },
      {
        "id": "b",
        "text": "An availability set automatically creates hundreds of regions; a scale set is a billing tag only"
      },
      {
        "id": "c",
        "text": "Both are storage tiers for blobs"
      },
      {
        "id": "d",
        "text": "Scale sets can only run in sovereign regions, and availability sets can only run on laptops"
      }
    ],
    "answer": "a",
    "explanation": "Use Virtual Machine Scale Sets when you want a matching fleet that can grow and shrink. Use an availability set when you want a smaller group of VMs in the same region to be spread across different fault domains and update domains. Availability zones offer another, zone-level isolation option in regions that support them.",
    "learn": {
      "title": "Describe Azure compute services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-12",
    "title": "Desktops from the cloud",
    "skill": "Describe virtual machine options",
    "type": "mc",
    "prompt": "What is Azure Virtual Desktop?",
    "options": [
      {
        "id": "a",
        "text": "A desktop and application virtualization service that runs in Azure, so users can access a Windows desktop or apps over the network"
      },
      {
        "id": "b",
        "text": "A physical monitor that Azure ships to every new customer"
      },
      {
        "id": "c",
        "text": "A type of blob access tier"
      },
      {
        "id": "d",
        "text": "The only way to open the Azure portal"
      }
    ],
    "answer": "a",
    "explanation": "Azure Virtual Desktop (AVD) provides virtual Windows desktops and RemoteApp experiences hosted in Azure. It is useful when people need a full desktop or line-of-business apps without those apps being installed on every local device.",
    "learn": {
      "title": "Describe Azure compute services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-13",
    "title": "What a virtual machine needs",
    "skill": "Describe the resources required for virtual machines",
    "type": "multi",
    "prompt": "When you create a typical Azure virtual machine, which of the following are required pieces of the solution? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "A virtual network (and a network interface) so the VM can communicate"
      },
      {
        "id": "b",
        "text": "A virtual disk to hold the operating system"
      },
      {
        "id": "c",
        "text": "A VM size (the combination of vCPU, memory, and related limits)"
      },
      {
        "id": "d",
        "text": "An Azure ExpressRoute circuit, which is mandatory for every VM"
      }
    ],
    "answer": [
      "a",
      "b",
      "c"
    ],
    "explanation": "A VM needs compute size, an OS disk, and networking (a NIC on a virtual network). A public IP is optional — many VMs use only private IPs. ExpressRoute is a private connectivity service for an on-premises network; it is not required to create a VM.",
    "learn": {
      "title": "Describe Azure compute services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-14",
    "title": "Where should this app live?",
    "skill": "Describe application hosting options",
    "type": "scenario",
    "prompt": "A team has a standard web app, does not want to manage servers, and is happy to deploy code or a container image to a managed platform. Which Azure hosting option best matches that brief?",
    "options": [
      {
        "id": "a",
        "text": "A virtual machine they patch themselves, as the only allowed path for web apps"
      },
      {
        "id": "b",
        "text": "Azure App Service (a web app), which is a platform-as-a-service hosting option"
      },
      {
        "id": "c",
        "text": "Azure Data Box, because web apps must be mailed to a datacenter on a disk"
      },
      {
        "id": "d",
        "text": "Microsoft Entra Domain Services, which is a web-app host"
      }
    ],
    "answer": "b",
    "explanation": "Azure offers several hosting options, including virtual machines, containers, and web apps on Azure App Service. App Service is the managed (PaaS) choice when you want to deploy a web app without running the underlying VMs. VMs remain a fit when you need OS-level control.",
    "learn": {
      "title": "Describe Azure compute services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-15",
    "title": "The purpose of a virtual network",
    "skill": "Describe virtual networking",
    "type": "mc",
    "prompt": "What is the purpose of an Azure virtual network (VNet)?",
    "options": [
      {
        "id": "a",
        "text": "It is a billing folder for invoices only"
      },
      {
        "id": "b",
        "text": "It is a private network in Azure where resources can communicate securely with each other, with the internet when you allow it, and with on-premises networks you connect"
      },
      {
        "id": "c",
        "text": "It replaces Microsoft Entra ID for all sign-ins"
      },
      {
        "id": "d",
        "text": "It is a type of availability zone"
      }
    ],
    "answer": "b",
    "explanation": "A virtual network is the foundation of Azure networking. You place resources on a VNet, divide it into subnets, and then control how traffic flows — inside Azure, to the internet, and to your own sites over VPN or ExpressRoute.",
    "learn": {
      "title": "Describe Azure networking services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-networking-services/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-16",
    "title": "Subnets, peering, and DNS",
    "skill": "Describe virtual networking",
    "type": "match",
    "prompt": "Match each Azure networking feature with its purpose.",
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
          "text": "A hosting service for DNS domains, so names can be resolved to addresses"
        },
        {
          "id": "r2",
          "text": "A segment of a virtual network used to group and isolate resources"
        },
        {
          "id": "r3",
          "text": "A connection between two virtual networks so their resources can communicate over the Microsoft backbone"
        }
      ]
    },
    "answer": {
      "subnet": "r2",
      "peer": "r3",
      "dns": "r1"
    },
    "explanation": "Subnets slice a VNet for organisation and control. Peering connects two VNets; traffic stays on Microsoft's network rather than going over the public internet. Azure DNS is a hosting service for DNS domains.",
    "learn": {
      "title": "Describe Azure networking services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-networking-services/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-17",
    "title": "VPN Gateway or ExpressRoute?",
    "skill": "Describe virtual networking",
    "type": "mc",
    "prompt": "A company wants a private connection from its office datacenter to Azure that does not travel over the public internet. Which service is designed for that?",
    "options": [
      {
        "id": "a",
        "text": "Azure VPN Gateway only, because every VPN path is a dedicated private fibre that never uses the internet"
      },
      {
        "id": "b",
        "text": "Azure ExpressRoute, which provides a private connection through a connectivity provider"
      },
      {
        "id": "c",
        "text": "Azure DNS, which creates a private fibre automatically"
      },
      {
        "id": "d",
        "text": "Azure Advisor, which is a networking cable product"
      }
    ],
    "answer": "b",
    "explanation": "ExpressRoute is a private connection to Azure through a connectivity provider; traffic does not go over the public internet. Azure VPN Gateway creates encrypted tunnels, typically over the internet, which is useful and often quicker to start, but it is not the same as a private dedicated circuit. Some designs use both.",
    "learn": {
      "title": "Describe Azure networking services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-networking-services/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-18",
    "title": "Public and private endpoints",
    "skill": "Define public and private endpoints",
    "type": "mc",
    "prompt": "What is the difference between a public endpoint and a private endpoint for an Azure service?",
    "options": [
      {
        "id": "a",
        "text": "A public endpoint is reachable on a public IP address; a private endpoint assigns a private IP from your virtual network so traffic stays on the private network"
      },
      {
        "id": "b",
        "text": "A private endpoint is always listed on a public search engine, and a public endpoint is never reachable"
      },
      {
        "id": "c",
        "text": "The two terms refer only to email signatures"
      },
      {
        "id": "d",
        "text": "Private endpoints can be created only in sovereign regions"
      }
    ],
    "answer": "a",
    "explanation": "A public endpoint uses a public IP (or a public hostname that resolves to one). A private endpoint uses Azure Private Link to bring the service into your VNet with a private IP, so clients can reach it without a public IP on that path. You still need to control access and DNS carefully.",
    "learn": {
      "title": "Describe Azure networking services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-networking-services/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-19",
    "title": "Four storage services",
    "skill": "Compare Azure Storage services",
    "type": "match",
    "prompt": "Match each Azure Storage service with a typical use.",
    "options": {
      "left": [
        {
          "id": "blob",
          "text": "Azure Blobs"
        },
        {
          "id": "file",
          "text": "Azure Files"
        },
        {
          "id": "queue",
          "text": "Azure Queues"
        },
        {
          "id": "table",
          "text": "Azure Tables"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "A NoSQL key-attribute store for structured, non-relational data"
        },
        {
          "id": "r2",
          "text": "Object storage for unstructured data such as documents, images, and backups"
        },
        {
          "id": "r3",
          "text": "A file share you can mount with protocols such as SMB or NFS"
        },
        {
          "id": "r4",
          "text": "A message queue for asynchronous communication between application parts"
        }
      ]
    },
    "answer": {
      "blob": "r2",
      "file": "r3",
      "queue": "r4",
      "table": "r1"
    },
    "explanation": "Azure Storage includes blobs (object storage), files (managed file shares), queues (messages), and tables (a simple NoSQL store). Disks for virtual machines are a related storage type, but the four services above are the classic comparison set for this exam area.",
    "learn": {
      "title": "Describe Azure storage services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-storage-services/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-20",
    "title": "Hot, cool, cold, archive",
    "skill": "Describe storage tiers",
    "type": "rank",
    "prompt": "Rank these Azure Blob Storage access tiers from the one meant for the most frequent access to the one meant for the rarest access (and the most flexible retrieval time).",
    "options": [
      {
        "id": "hot",
        "text": "Hot"
      },
      {
        "id": "cool",
        "text": "Cool"
      },
      {
        "id": "cold",
        "text": "Cold"
      },
      {
        "id": "archive",
        "text": "Archive"
      }
    ],
    "answer": [
      "hot",
      "cool",
      "cold",
      "archive"
    ],
    "explanation": "Hot is for data you touch often: higher storage price, lower access price. Cool (minimum around 30 days) and Cold (minimum around 90 days) are online tiers for less frequent access. Archive is an offline tier for rarely needed data, with retrieval that can take hours and a longer minimum storage duration. Choose based on how often you need the data, not only on the storage price.",
    "learn": {
      "title": "Describe Azure storage services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-storage-services/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-21",
    "title": "Copies of your data",
    "skill": "Describe redundancy options",
    "type": "mc",
    "prompt": "Which description of Azure Storage redundancy is correct?",
    "options": [
      {
        "id": "a",
        "text": "Locally redundant storage (LRS) keeps copies in a single datacenter; zone-redundant storage (ZRS) spreads copies across availability zones; geo-redundant options also copy data to a secondary region"
      },
      {
        "id": "b",
        "text": "All redundancy options keep only one copy of each file, in one rack"
      },
      {
        "id": "c",
        "text": "Geo-redundant storage is the same thing as a resource lock"
      },
      {
        "id": "d",
        "text": "Zone-redundant storage can be used only with the Archive tier in every region"
      }
    ],
    "answer": "a",
    "explanation": "LRS replicates within one datacenter. ZRS replicates across availability zones in a region. GRS and GZRS also replicate to a secondary region (GZRS uses zones in the primary region). Read-access variants (RA-GRS, RA-GZRS) let you read from the secondary. The best choice depends on the outage you need to survive.",
    "learn": {
      "title": "Describe Azure storage services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-storage-services/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-22",
    "title": "Accounts and types",
    "skill": "Describe storage account options and storage types",
    "type": "mc",
    "prompt": "A team needs a general Azure Storage account for blobs, files, queues, and tables in a standard setup. Which starting choice is the usual recommendation?",
    "options": [
      {
        "id": "a",
        "text": "A general-purpose v2 storage account, which supports the standard set of Azure Storage services"
      },
      {
        "id": "b",
        "text": "An availability set, which is a type of storage account"
      },
      {
        "id": "c",
        "text": "A management group, which stores blobs by default"
      },
      {
        "id": "d",
        "text": "Azure Virtual Desktop, which is required before you can store a file"
      }
    ],
    "answer": "a",
    "explanation": "A general-purpose v2 (GPv2) storage account is the standard, recommended account type for most new deployments and supports blobs, files, queues, and tables. There are also specialised account kinds and performance tiers (standard versus premium) for particular workloads. Pick the account features to match the services and performance you need.",
    "learn": {
      "title": "Describe Azure storage services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-storage-services/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-23",
    "title": "Moving files into Azure",
    "skill": "Identify options for moving files",
    "type": "match",
    "prompt": "Match each file-transfer tool with the way people typically use it.",
    "options": {
      "left": [
        {
          "id": "azcopy",
          "text": "AzCopy"
        },
        {
          "id": "explorer",
          "text": "Azure Storage Explorer"
        },
        {
          "id": "sync",
          "text": "Azure File Sync"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "A graphical app for browsing and managing storage accounts"
        },
        {
          "id": "r2",
          "text": "A command-line tool for high-performance copying to and from Azure Storage"
        },
        {
          "id": "r3",
          "text": "A service that synchronises an on-premises Windows Server file share with Azure Files"
        }
      ]
    },
    "answer": {
      "azcopy": "r2",
      "explorer": "r1",
      "sync": "r3"
    },
    "explanation": "AzCopy is the command-line copy tool. Azure Storage Explorer is the graphical tool. Azure File Sync keeps an on-premises Windows Server share in sync with Azure Files, which is useful when you want a cloud file share without abandoning the local server in one step.",
    "learn": {
      "title": "Describe Azure storage services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-storage-services/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-24",
    "title": "Migrate, or ship a box?",
    "skill": "Describe migration options",
    "type": "mc",
    "prompt": "Which pair is correct?",
    "options": [
      {
        "id": "a",
        "text": "Azure Migrate is a hub for discovering, assessing, and migrating workloads; Azure Data Box is a physical device you use to transfer large amounts of data when a network copy is impractical"
      },
      {
        "id": "b",
        "text": "Azure Data Box is an identity service, and Azure Migrate is a type of blob tier"
      },
      {
        "id": "c",
        "text": "Azure Migrate can only move physical monitors, and Data Box can only send email"
      },
      {
        "id": "d",
        "text": "Both products are discontinued names for Microsoft Entra ID"
      }
    ],
    "answer": "a",
    "explanation": "Azure Migrate is the central service for assessing and migrating machines, databases, and other workloads. Azure Data Box (and related devices) is for offline, large-volume data transfer: Microsoft ships you a device, you copy data onto it, and you send it back. Choose based on data volume, available bandwidth, and time.",
    "learn": {
      "title": "Describe Azure storage services",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-storage-services/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-25",
    "title": "Entra ID and Domain Services",
    "skill": "Describe directory services in Azure",
    "type": "mc",
    "prompt": "How do Microsoft Entra ID and Microsoft Entra Domain Services differ?",
    "options": [
      {
        "id": "a",
        "text": "Microsoft Entra ID is Azure's cloud identity and access service; Microsoft Entra Domain Services provides managed domain services such as domain join, group policy, LDAP, and Kerberos/NTLM without you running domain controllers"
      },
      {
        "id": "b",
        "text": "They are two names for Azure Blob Storage"
      },
      {
        "id": "c",
        "text": "Microsoft Entra ID is only for on-premises file servers, and Domain Services is only for public websites"
      },
      {
        "id": "d",
        "text": "Microsoft Entra Domain Services replaced Azure Resource Manager"
      }
    ],
    "answer": "a",
    "explanation": "Microsoft Entra ID (formerly Azure Active Directory) is the cloud directory for users, groups, apps, and sign-in. Microsoft Entra Domain Services is a managed domain you can domain-join VMs to, when you need classic Active Directory-style protocols without operating the domain controllers yourself. They work together; one does not simply replace the other.",
    "learn": {
      "title": "Describe Azure identity, access, and security",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-26",
    "title": "How people sign in",
    "skill": "Describe authentication methods in Azure",
    "type": "match",
    "prompt": "Match each authentication approach with a plain description.",
    "options": {
      "left": [
        {
          "id": "sso",
          "text": "Single sign-on (SSO)"
        },
        {
          "id": "mfa",
          "text": "Multifactor authentication (MFA)"
        },
        {
          "id": "pwless",
          "text": "Passwordless authentication"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Sign in with something other than a password, such as a device-bound credential or a passkey, often plus a biometric or PIN"
        },
        {
          "id": "r2",
          "text": "Sign in once and reach several applications without entering credentials each time"
        },
        {
          "id": "r3",
          "text": "Require more than one factor, such as a password plus a device prompt or a one-time code"
        }
      ]
    },
    "answer": {
      "sso": "r2",
      "mfa": "r3",
      "pwless": "r1"
    },
    "explanation": "SSO reduces repeated sign-ins. MFA adds a second factor so a stolen password is not enough. Passwordless methods aim to remove the password entirely and use a stronger authenticator. These can be combined — for example SSO with MFA or a passwordless method.",
    "learn": {
      "title": "Describe Azure identity, access, and security",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-27",
    "title": "People outside the directory",
    "skill": "Describe external identities in Azure",
    "type": "mc",
    "prompt": "What do external identities in Azure help you do?",
    "options": [
      {
        "id": "a",
        "text": "Let people outside your organization, such as partners or guests, sign in to your apps and resources with their own or invited identities, under your control"
      },
      {
        "id": "b",
        "text": "Delete Microsoft Entra ID so that nobody needs an account"
      },
      {
        "id": "c",
        "text": "Create a new Azure region in a partner's office automatically"
      },
      {
        "id": "d",
        "text": "Bypass all Conditional Access and role assignments permanently"
      }
    ],
    "answer": "a",
    "explanation": "External identities cover collaboration with people who are not in your staff directory — for example guest (B2B) users who use their own credentials to access an app you invite them to. You still apply access policies. It is not a way to turn security off.",
    "learn": {
      "title": "Describe Azure identity, access, and security",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-28",
    "title": "If this, then that at sign-in",
    "skill": "Describe Microsoft Entra Conditional Access",
    "type": "scenario",
    "prompt": "A finance app should be reachable only if the user completes multifactor authentication when they sign in from outside the office network. Which Azure capability is designed for that kind of rule?",
    "options": [
      {
        "id": "a",
        "text": "Azure Data Box"
      },
      {
        "id": "b",
        "text": "Microsoft Entra Conditional Access"
      },
      {
        "id": "c",
        "text": "AzCopy"
      },
      {
        "id": "d",
        "text": "An Azure Files access tier named Conditional"
      }
    ],
    "answer": "b",
    "explanation": "Conditional Access is a policy engine in Microsoft Entra ID. You set conditions (user, app, location, device, risk, and so on) and then require controls such as MFA or block access. It is a core way to implement 'never trust, always verify' at sign-in time.",
    "learn": {
      "title": "Describe Azure identity, access, and security",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-29",
    "title": "Who is allowed to do what",
    "skill": "Describe Azure role-based access control (RBAC)",
    "type": "mc",
    "prompt": "What does Azure role-based access control (RBAC) do?",
    "options": [
      {
        "id": "a",
        "text": "It assigns roles to identities at a scope (management group, subscription, resource group, or resource) so you can grant only the actions people need"
      },
      {
        "id": "b",
        "text": "It encrypts every disk with a unique colour"
      },
      {
        "id": "c",
        "text": "It is a replacement for all networking"
      },
      {
        "id": "d",
        "text": "It automatically publishes every resource on the public internet"
      }
    ],
    "answer": "a",
    "explanation": "Azure RBAC is how you authorise what an identity can do to Azure resources. Built-in roles such as Reader, Contributor, and Owner are common starting points, and you assign them at a chosen scope. RBAC is not a substitute for Azure Policy, which is about resource configuration and compliance rather than user permissions.",
    "learn": {
      "title": "Describe Azure identity, access, and security",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-30",
    "title": "Zero Trust and defense in depth",
    "skill": "Describe Zero Trust and defense-in-depth",
    "type": "mc",
    "prompt": "Which pair of descriptions is accurate?",
    "options": [
      {
        "id": "a",
        "text": "Zero Trust assumes breach and verifies explicitly with least-privilege access; defense in depth uses several layers of security so one failure does not expose everything"
      },
      {
        "id": "b",
        "text": "Zero Trust means you trust every user on the office Wi-Fi; defense in depth means you use only a single firewall"
      },
      {
        "id": "c",
        "text": "Both phrases refer only to physical door locks in a datacenter and to nothing else"
      },
      {
        "id": "d",
        "text": "Defense in depth is an Azure Storage access tier, and Zero Trust is a type of virtual machine"
      }
    ],
    "answer": "a",
    "explanation": "Zero Trust is a strategy: verify explicitly, use least privilege, and assume a breach. Defense in depth is the practice of stacking layers — identity, network, compute, data, and so on — so that no single control is your only defence. They complement each other.",
    "learn": {
      "title": "Describe Azure identity, access, and security",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-31",
    "title": "Defender for Cloud",
    "skill": "Describe the purpose of Microsoft Defender for Cloud",
    "type": "mc",
    "prompt": "What is the purpose of Microsoft Defender for Cloud?",
    "options": [
      {
        "id": "a",
        "text": "It is a tool that only sends marketing email"
      },
      {
        "id": "b",
        "text": "It helps you understand and improve your security posture in Azure (and connected environments) and provides threat protection and security recommendations"
      },
      {
        "id": "c",
        "text": "It is the Azure pricing calculator under another name"
      },
      {
        "id": "d",
        "text": "It replaces Azure Resource Manager templates"
      }
    ],
    "answer": "b",
    "explanation": "Microsoft Defender for Cloud is Azure's security posture and threat-protection service. It assesses configuration, recommends hardening steps, and includes Defender plans that add deeper threat detection for certain resource types. It is the current name you should know (not the older 'Azure Security Center' label).",
    "learn": {
      "title": "Describe Azure identity, access, and security",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-32",
    "title": "What drives an Azure bill",
    "skill": "Describe factors that can affect costs in Azure",
    "type": "multi",
    "prompt": "Which of the following typically affect the cost of Azure resources? Select all that apply.",
    "options": [
      {
        "id": "a",
        "text": "The resource type, size or SKU, and how long or how much you use it"
      },
      {
        "id": "b",
        "text": "The region you deploy in, and outbound data transfer in many cases"
      },
      {
        "id": "c",
        "text": "Whether you pay as you go or use a reservation or other committed discount"
      },
      {
        "id": "d",
        "text": "The first name of the user who clicked Create, which Azure prices by letter of the alphabet"
      }
    ],
    "answer": [
      "a",
      "b",
      "c"
    ],
    "explanation": "Cost depends on what you deploy, how you size and use it, where it runs, and how you pay (pay-as-you-go versus reservations or savings plans, for example). Data leaving Azure is often billable. A person's name is not a pricing factor. Tags do not change the unit price, but they help you attribute costs afterwards.",
    "learn": {
      "title": "Describe cost management in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-33",
    "title": "Estimate first, then watch the bill",
    "skill": "Explore the pricing calculator and cost management",
    "type": "mc",
    "prompt": "Which pair is correct?",
    "options": [
      {
        "id": "a",
        "text": "The Azure pricing calculator estimates costs before you deploy; Microsoft Cost Management helps you monitor, allocate, and control actual spend once resources are running"
      },
      {
        "id": "b",
        "text": "Cost Management can only estimate future prices, and the pricing calculator is the only place to see last month's invoice"
      },
      {
        "id": "c",
        "text": "Neither tool exists; Azure bills are always a surprise"
      },
      {
        "id": "d",
        "text": "The pricing calculator deletes resource groups that cost too much"
      }
    ],
    "answer": "a",
    "explanation": "Use the pricing calculator to model a design before you build it. Use Cost Management (budgets, alerts, cost analysis, recommendations) to watch real usage and keep spend in bounds. They complement each other; one does not replace the other.",
    "learn": {
      "title": "Describe cost management in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-34",
    "title": "Tags as labels, not locks",
    "skill": "Describe the purpose of tags",
    "type": "tf",
    "prompt": "Azure tags are name-value labels you attach to resources (and other scopes) to organise them — for example by department, project, or environment — and to help analyse costs.",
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
    "explanation": "Tags are metadata. They are invaluable for cost reports and automation, but they do not by themselves block a deletion or change a SKU. If you need to enforce a tag, you typically use Azure Policy. If you need to prevent a delete, you use a resource lock.",
    "learn": {
      "title": "Describe cost management in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-35",
    "title": "Purview, Policy, and locks",
    "skill": "Describe features and tools for governance and compliance",
    "type": "match",
    "prompt": "Match each governance tool with its purpose.",
    "options": {
      "left": [
        {
          "id": "purview",
          "text": "Microsoft Purview"
        },
        {
          "id": "policy",
          "text": "Azure Policy"
        },
        {
          "id": "lock",
          "text": "Resource locks"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "Prevents accidental deletion or changes by applying CanNotDelete or ReadOnly at a scope"
        },
        {
          "id": "r2",
          "text": "A data governance and compliance family of services for discovering, cataloguing, and governing data"
        },
        {
          "id": "r3",
          "text": "Evaluates Azure resources against rules you set, such as allowed locations or required tags, and can audit or deny non-compliant settings"
        }
      ]
    },
    "answer": {
      "purview": "r2",
      "policy": "r3",
      "lock": "r1"
    },
    "explanation": "Microsoft Purview is about data governance and compliance (knowing and controlling your data). Azure Policy is about the configuration of Azure resources. Resource locks are a simple, strong control to stop deletes or edits. Policy is not the same as RBAC: Policy asks 'is this resource configured correctly?'; RBAC asks 'may this identity perform this action?'",
    "learn": {
      "title": "Describe features and tools in Azure for governance and compliance",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-features-tools-azure-for-governance-compliance/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-36",
    "title": "The portal and the shells",
    "skill": "Describe the Azure portal, Cloud Shell, CLI, and PowerShell",
    "type": "mc",
    "prompt": "Which statement is accurate?",
    "options": [
      {
        "id": "a",
        "text": "The Azure portal is a web-based graphical console; Azure Cloud Shell is a browser-based shell that can run Azure CLI or Azure PowerShell; CLI and PowerShell are also installable locally for scripting"
      },
      {
        "id": "b",
        "text": "Azure PowerShell can only run inside a virtual machine's BIOS"
      },
      {
        "id": "c",
        "text": "The Azure portal is the only supported way to create a resource, and scripts are forbidden"
      },
      {
        "id": "d",
        "text": "Azure CLI is a storage access tier"
      }
    ],
    "answer": "a",
    "explanation": "You can manage Azure in the portal, in Cloud Shell, or from local Azure CLI and Azure PowerShell sessions. The same Resource Manager API sits underneath. Pick the portal for exploration and the command-line tools when you want something repeatable.",
    "learn": {
      "title": "Describe features and tools for managing and deploying Azure resources",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-features-tools-manage-deploy-azure-resources/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-37",
    "title": "Azure Arc and infrastructure as code",
    "skill": "Describe Azure Arc and infrastructure as code",
    "type": "mc",
    "prompt": "Which pair is correct?",
    "options": [
      {
        "id": "a",
        "text": "Azure Arc extends Azure management to servers and other resources outside Azure; infrastructure as code (IaC) means you describe and deploy infrastructure from files, not only from clicks in the portal"
      },
      {
        "id": "b",
        "text": "Azure Arc is a blob access tier, and IaC is a type of availability zone"
      },
      {
        "id": "c",
        "text": "IaC forbids the use of templates, and Arc only manages computer monitors"
      },
      {
        "id": "d",
        "text": "Both are older names for Azure DNS"
      }
    ],
    "answer": "a",
    "explanation": "Azure Arc lets you project non-Azure resources (such as on-premises or other-cloud servers and Kubernetes clusters) into Azure resource management, so you can use familiar tools such as policy. Infrastructure as code means the environment is defined in files you can review and version — for example ARM templates.",
    "learn": {
      "title": "Describe features and tools for managing and deploying Azure resources",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-features-tools-manage-deploy-azure-resources/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-38",
    "title": "Resource Manager and templates",
    "skill": "Describe Azure Resource Manager (ARM) and ARM templates",
    "type": "mc",
    "prompt": "What is Azure Resource Manager (ARM), and what is an ARM template?",
    "options": [
      {
        "id": "a",
        "text": "ARM is the deployment and management service for Azure; an ARM template is a JSON file that describes resources so you can deploy them consistently as infrastructure as code"
      },
      {
        "id": "b",
        "text": "ARM is a physical rack Microsoft sells, and an ARM template is a support ticket"
      },
      {
        "id": "c",
        "text": "ARM templates can only delete subscriptions, never create resources"
      },
      {
        "id": "d",
        "text": "Azure Resource Manager is used only for Microsoft Entra Conditional Access"
      }
    ],
    "answer": "a",
    "explanation": "Almost everything you do in Azure goes through Azure Resource Manager. ARM templates are JSON documents that declare what should exist. Bicep is a related, more readable language that compiles to ARM templates; the exam skills list names ARM and ARM templates, so know those first.",
    "learn": {
      "title": "Describe features and tools for managing and deploying Azure resources",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-features-tools-manage-deploy-azure-resources/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-39",
    "title": "Advisor and Service Health",
    "skill": "Describe Azure Advisor and Azure Service Health",
    "type": "mc",
    "prompt": "Which pair is correct?",
    "options": [
      {
        "id": "a",
        "text": "Azure Advisor gives personalised recommendations (such as cost, security, reliability, performance, and operational excellence); Azure Service Health tells you about Azure incidents, planned maintenance, and health advisories that affect your resources"
      },
      {
        "id": "b",
        "text": "Azure Service Health is a general public status page with no link to your subscriptions, and Advisor only changes VM passwords"
      },
      {
        "id": "c",
        "text": "Advisor and Service Health are both storage redundancy options"
      },
      {
        "id": "d",
        "text": "You can see Advisor recommendations only if you mail a letter to a datacenter"
      }
    ],
    "answer": "a",
    "explanation": "Advisor looks at your resources and suggests improvements. Service Health is the personalised view of Azure platform issues and planned work that apply to you, plus a way to set up alerts. The public Azure Status page is a separate, global view; Service Health is the one tied to your resources.",
    "learn": {
      "title": "Describe monitoring tools in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-monitoring-tools-azure/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-40",
    "title": "Azure Monitor's toolkit",
    "skill": "Describe Azure Monitor, including Log Analytics, alerts, and Application Insights",
    "type": "match",
    "prompt": "Match each Azure Monitor piece with what it is for.",
    "options": {
      "left": [
        {
          "id": "mon",
          "text": "Azure Monitor"
        },
        {
          "id": "logs",
          "text": "Log Analytics"
        },
        {
          "id": "alert",
          "text": "Azure Monitor alerts"
        },
        {
          "id": "appi",
          "text": "Azure Monitor Application Insights"
        }
      ],
      "right": [
        {
          "id": "r1",
          "text": "An application performance service for web apps and other code, collecting telemetry such as requests and exceptions"
        },
        {
          "id": "r2",
          "text": "The platform for collecting and analysing metrics and logs from Azure and other sources"
        },
        {
          "id": "r3",
          "text": "Notifications triggered when a metric, log query, or activity meets a condition you set"
        },
        {
          "id": "r4",
          "text": "The tool and workspace you use to query collected logs (typically with Kusto Query Language)"
        }
      ]
    },
    "answer": {
      "mon": "r2",
      "logs": "r4",
      "alert": "r3",
      "appi": "r1"
    },
    "explanation": "Azure Monitor is the umbrella. Metrics and logs land there. Log Analytics is how you query logs. Alerts notify you when something crosses a threshold. Application Insights is the Application Performance Management (APM) feature for your applications. Together they help you see what is happening and react to it.",
    "learn": {
      "title": "Describe monitoring tools in Azure",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-monitoring-tools-azure/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-41",
    "title": "A cloud concept in Azure clothing",
    "skill": "Describe the consumption-based model and serverless",
    "type": "scenario",
    "prompt": "A team wants to run a small piece of code when a file arrives, pay mainly for those runs, and avoid managing a virtual machine. Which Azure approach best matches the brief?",
    "options": [
      {
        "id": "a",
        "text": "A always-on virtual machine they patch, left running all month even when no files arrive"
      },
      {
        "id": "b",
        "text": "A serverless service such as Azure Functions, which can run on an event and is typically billed by use"
      },
      {
        "id": "c",
        "text": "Azure Data Box, because every file arrival requires a shipped disk"
      },
      {
        "id": "d",
        "text": "A resource lock, which executes code when a file arrives"
      }
    ],
    "answer": "b",
    "explanation": "This is the consumption and serverless idea applied in Azure. Azure Functions can trigger on events (including storage events) without you running a VM all day. You still need to design permissions, observe costs, and handle failures — but you are not patching an idle server.",
    "learn": {
      "title": "Describe cloud computing",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/"
    },
    "flavor": "",
    "technical": false
  },
  {
    "id": "az-42",
    "title": "IaaS, PaaS, and SaaS on Azure",
    "skill": "Identify appropriate use cases for each cloud service type",
    "type": "match",
    "prompt": "Match each Azure example with the cloud service type it usually represents.",
    "options": {
      "left": [
        {
          "id": "e1",
          "text": "An Azure virtual machine where you install and patch the operating system"
        },
        {
          "id": "e2",
          "text": "Azure App Service, where you deploy an app and Azure manages the platform"
        },
        {
          "id": "e3",
          "text": "Microsoft 365, which people use as a finished productivity suite"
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
      "e1": "iaas",
      "e2": "paas",
      "e3": "saas"
    },
    "explanation": "The service-type definitions from general cloud theory still apply in Azure. Virtual machines are a classic IaaS offering. App Service is PaaS. Microsoft 365 is SaaS. Always check who patches what before you choose.",
    "learn": {
      "title": "Describe cloud service types",
      "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-service-types/"
    },
    "flavor": "",
    "technical": false
  }
];
