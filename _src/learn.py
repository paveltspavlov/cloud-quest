"""Official Microsoft Learn URLs used by Cloud Quest."""

MOD = "https://learn.microsoft.com/en-us/training/modules/{}/"
PATH = "https://learn.microsoft.com/en-us/training/paths/{}/"
DOC = "https://learn.microsoft.com/en-us/{}"

def mod(slug, title):
    return {"title": title, "url": MOD.format(slug)}

def path(slug, title):
    return {"title": title, "url": PATH.format(slug)}

def doc(rest, title):
    return {"title": title, "url": DOC.format(rest)}

# AZ-900 / cloud theory modules
CLOUD_COMPUTE = mod("describe-cloud-compute", "Describe cloud computing")
CLOUD_BENEFITS = mod("describe-benefits-use-cloud-services", "Describe the benefits of using cloud services")
CLOUD_TYPES = mod("describe-cloud-service-types", "Describe cloud service types")
AZ_CORE = mod("describe-core-architectural-components-of-azure", "Describe the core architectural components of Azure")
AZ_COMPUTE = mod("describe-azure-compute-networking-services", "Describe Azure compute services")
AZ_NET = mod("describe-azure-networking-services", "Describe Azure networking services")
AZ_STORAGE = mod("describe-azure-storage-services", "Describe Azure storage services")
AZ_IDENTITY = mod("describe-azure-identity-access-security", "Describe Azure identity, access, and security")
AZ_COST = mod("describe-cost-management-azure", "Describe cost management in Azure")
AZ_GOV = mod("describe-features-tools-azure-for-governance-compliance", "Describe features and tools in Azure for governance and compliance")
AZ_DEPLOY = mod("describe-features-tools-manage-deploy-azure-resources", "Describe features and tools for managing and deploying Azure resources")
AZ_MONITOR = mod("describe-monitoring-tools-azure", "Describe monitoring tools in Azure")

# AI concepts
AI_INTRO = mod("get-started-ai-fundamentals", "Introduction to AI concepts")
AI_GEN = mod("fundamentals-generative-ai", "Introduction to generative AI and agents")
AI_NLP = mod("introduction-language", "Introduction to natural language processing concepts")
AI_SPEECH = mod("introduction-ai-speech", "Introduction to AI speech concepts")
AI_VISION = mod("introduction-computer-vision", "Introduction to computer vision concepts")
AI_EXTRACT = mod("introduction-information-extraction", "Introduction to AI-powered information extraction concepts")
AI_RAG = mod("rag-fundamentals", "Introduction to retrieval-augmented generation concepts")

# Foundry / AI-901 implementation
FY_START = mod("get-started-with-ai-in-azure", "Get started with AI in Azure")
FY_GEN = mod("get-started-with-generative-ai-and-agents", "Get started with generative AI and agents in Azure")
FY_TEXT = mod("get-started-text-analysis-azure", "Get started with text analysis in Azure")
FY_SPEECH = mod("get-started-speech-azure", "Get started with speech in Azure")
FY_VISION = mod("get-started-vision-azure", "Get started with computer vision in Azure")
FY_EXTRACT = mod("get-started-information-extraction", "Get started with AI-powered information extraction in Azure")
FY_IQ = mod("get-started-foundry-iq", "Get started with Microsoft Foundry IQ")

AZ900_GUIDE = doc("credentials/certifications/resources/study-guides/az-900", "AZ-900 study guide (skills as of 20 July 2026)")
AI901_GUIDE = doc("credentials/certifications/resources/study-guides/ai-901", "AI-901 study guide (skills as of 15 April 2026)")
RESPONSIBLE = doc("azure/machine-learning/concept-responsible-ai", "Responsible AI principles in Azure")
