import { ResearcherProp } from "./researchers/[researcher_name]/page";
import { Project, TeamMember } from "./types";

export const projects: Record<string, Project> = {
  "BGCCI": {
    title: "Seven Cities Workforce & Economic Insights Dashboard",
    sections: [{
      heading: "Project Description",
      body:
        `The Bunbury Geographe Chamber of Commerce and Industry (BGCCI) has partnered with The
        University of Western Australia (UWA) on an innovative data analytics project designed to provide a
        clearer picture of workforce trends, economic opportunities and future skills needs across seven of
        Western Australia's regional cities.\n

        The Seven Cities Workforce & Economic Insights Dashboard brings together workforce and
        population data to help identify emerging industries, changing employment patterns and potential
        workforce challenges, providing valuable intelligence to support regional business growth,
        investment and economic development.\n

        The project compares Bunbury, Albany, Broome, Geraldton, Kalgoorlie-Boulder, Karratha and Port
        Hedland, allowing better understand how the South West workforce compares with other major
        regional centres.\n

        Developed by a team of UWA students as an industry-based project, the interactive dashboard
        draws on Australian Bureau of Statistics Census data from 2016 and 2021, combining information on
        employment, industry sectors, occupations, qualifications, migration and population trends. The
        2026 Census data will be added once it becomes available, including other data sources.

        BGCCI CEO Sean McKeown said the partnership demonstrates the value of bringing academic
        expertise and regional industry knowledge together to address real-world economic challenges. \n

        "For regional economies to grow, we need to understand not only where we are today, but where our
        workforce is heading and what skills our businesses will need in the future"\n

        "This project gives us the ability to compare Bunbury with other regional cities across Western
        Australia, identify emerging trends and better understand the opportunities and challenges facing
        our local economy". `},],
    team: [
      { name: "Dhruv Bagrawat", role: "Project Manager" },
      { name: "Arshiya Tunazzina Najib", role: "Assistant Project Manager" },
      { name: "Paul Mathew", role: "Data Lead" },
      { name: "Gayathri Naresh Kumar", role: "Research and Insight Lead" },
      { name: "Jinyu “Whale” Yang", role: "Dashboard Lead" },
    ],
    resources: [
      { label: "Full report download", href: "#" },
    ],
  },
  "AV_Freight": {
    title: "Preparing Western Australia for Automated On-Road Freight",
    sections: [{
      heading: "Project description",
      body: `Automated freight presents a significant opportunity to transform Western Australia's supply chains, enhance productivity and address longstanding challenges associated with vast distances, workforce shortages and freight transport efficiency. 

This project investigates WA's readiness for automated on-road freight and develops a practical pathway from technology trials to commercial deployment. It integrates international research, freight demand and network data, infrastructure characteristics, regulatory requirements and industry insights to identify promising applications across agriculture, mining, port logistics and highway freight operations. 

Through a combination of literature review, data-driven analysis, stakeholder engagement and geographically specific use cases, the research develops an implementation playbook to guide government and industry in preparing for, testing, evaluating and scaling automated freight operations.`
    }, {
      heading: "Research Highlights",
      body: `Integration of freight flows, road networks, infrastructure, land-use, connectivity and regulatory information to inform deployment opportunities. 

Development of four specific use cases, representing diverse freight tasks and operating environments. 

Engagement with government and industry stakeholders to identify deployment barriers, opportunities and enabling conditions. 

Development of a staged implementation framework and playbook incorporating trial preparation, operational readiness, performance indicators, safety assurance, governance and pathways to commercial deployment. `
    },],
    team: [
      { name: "Doina Olaru", role: "Team Member" },
      { name: "Brett Smith", role: "Team Member" },
      { name: "Lillian Wu", role: "Team Member" },
      { name: "Mehdi Asadabadi", role: "Team Member" },
    ],
    resources: []
  },
  "DV_Freight": {
    title: "Preparing Western Australia for Automated On-Road Freight",
    sections: [{
      heading: "Project description",
      body: `Automated freight presents a significant opportunity to transform Western Australia's supply chains, enhance productivity and address longstanding challenges associated with vast distances, workforce shortages and freight transport efficiency. 

This project investigates WA's readiness for automated on-road freight and develops a practical pathway from technology trials to commercial deployment. It integrates international research, freight demand and network data, infrastructure characteristics, regulatory requirements and industry insights to identify promising applications across agriculture, mining, port logistics and highway freight operations. 

Through a combination of literature review, data-driven analysis, stakeholder engagement and geographically specific use cases, the research develops an implementation playbook to guide government and industry in preparing for, testing, evaluating and scaling automated freight operations.`
    }, {
      heading: "Research Highlights",
      body: `Integration of freight flows, road networks, infrastructure, land-use, connectivity and regulatory information to inform deployment opportunities. 

Development of four specific use cases, representing diverse freight tasks and operating environments. 

Engagement with government and industry stakeholders to identify deployment barriers, opportunities and enabling conditions. 

Development of a staged implementation framework and playbook incorporating trial preparation, operational readiness, performance indicators, safety assurance, governance and pathways to commercial deployment. `
    },],
    team: [
      { name: "Doina Olaru", role: "Team Member" },
      { name: "Brett Smith", role: "Team Member" },
      { name: "Lillian Wu", role: "Team Member" },
      { name: "Mehdi Asadabadi", role: "Team Member" },
    ],
    resources: []
  },
  "BV_Freight": {
    title: "Preparing Western Australia for Automated On-Road Freight",
    sections: [{
      heading: "Project description",
      body: `Automated freight presents a significant opportunity to transform Western Australia's supply chains, enhance productivity and address longstanding challenges associated with vast distances, workforce shortages and freight transport efficiency. 

This project investigates WA's readiness for automated on-road freight and develops a practical pathway from technology trials to commercial deployment. It integrates international research, freight demand and network data, infrastructure characteristics, regulatory requirements and industry insights to identify promising applications across agriculture, mining, port logistics and highway freight operations. 

Through a combination of literature review, data-driven analysis, stakeholder engagement and geographically specific use cases, the research develops an implementation playbook to guide government and industry in preparing for, testing, evaluating and scaling automated freight operations.`
    }, {
      heading: "Research Highlights",
      body: `Integration of freight flows, road networks, infrastructure, land-use, connectivity and regulatory information to inform deployment opportunities. 

Development of four specific use cases, representing diverse freight tasks and operating environments. 

Engagement with government and industry stakeholders to identify deployment barriers, opportunities and enabling conditions. 

Development of a staged implementation framework and playbook incorporating trial preparation, operational readiness, performance indicators, safety assurance, governance and pathways to commercial deployment. `
    },],
    team: [
      { name: "Doina Olaru", role: "Team Member" },
      { name: "Brett Smith", role: "Team Member" },
      { name: "Lillian Wu", role: "Team Member" },
      { name: "Mehdi Asadabadi", role: "Team Member" },
    ],
    resources: []
  },
  "CV_Freight": {
    title: "Preparing Western Australia for Automated On-Road Freight",
    sections: [{
      heading: "Project description",
      body: `Automated freight presents a significant opportunity to transform Western Australia's supply chains, enhance productivity and address longstanding challenges associated with vast distances, workforce shortages and freight transport efficiency. 

This project investigates WA's readiness for automated on-road freight and develops a practical pathway from technology trials to commercial deployment. It integrates international research, freight demand and network data, infrastructure characteristics, regulatory requirements and industry insights to identify promising applications across agriculture, mining, port logistics and highway freight operations. 

Through a combination of literature review, data-driven analysis, stakeholder engagement and geographically specific use cases, the research develops an implementation playbook to guide government and industry in preparing for, testing, evaluating and scaling automated freight operations.`
    }, {
      heading: "Research Highlights",
      body: `Integration of freight flows, road networks, infrastructure, land-use, connectivity and regulatory information to inform deployment opportunities. 

Development of four specific use cases, representing diverse freight tasks and operating environments. 

Engagement with government and industry stakeholders to identify deployment barriers, opportunities and enabling conditions. 

Development of a staged implementation framework and playbook incorporating trial preparation, operational readiness, performance indicators, safety assurance, governance and pathways to commercial deployment. `
    },
    {
      heading: "Research impact",

      body: `The research provides an evidence-based foundation for positioning WA as a leader in automated freight innovation. Its findings can inform government policy, regulatory reform, infrastructure investment and industry decision-making, reducing uncertainty associated with the adoption of emerging technologies. 

The implementation framework supports a coordinated transition towards safer, more efficient, resilient and potentially more sustainable freight supply chains. It also establishes a foundation for future industry–government–university collaborations, technology demonstrations and an automated freight living lab in WA. `
    }],

    team: [
      { name: "Doina Olaru", role: "Team Member" },
      { name: "Brett Smith", role: "Team Member" },
      { name: "Lillian Wu", role: "Team Member" },
      { name: "Mehdi Asadabadi", role: "Team Member" },
    ],
    resources: []
  },

};


const shujie: TeamMember = {
  name: "Shujie Luan",
  role: "Lecturer in Management and Organisations, UWA Business School; Affiliate, Centre for Business Data Analytics",
  avatar: "/shujie.jpg",
  description: "Shujie Luan is a Lecturer in Management and Organisations at UWA Business School and an affiliate of the Centre for Business Data Analytics. She uses analytical models and data to study healthcare AI, including algorithmic bias, physician liability and human–AI interaction, as well as consumer choice, assortment and pricing. She holds a PhD from Southeast University, China, where her thesis won the Outstanding Doctoral Dissertation Award, and spent two years as a visiting scholar at Johns Hopkins University. Her work appears in Management Science (forthcoming), Production and Operations Management and Omega.",
  research_link: "https://research-repository.uwa.edu.au/en/persons/shujie-luan/",
};


const fairerClinicalAI: Project = {
  title: "Fairer Clinical AI: How Liability Rules Shape AI Design and Physician Use",
  sections: [
    {
      heading: "Project description",
      body:
        "AI tools increasingly support clinical decisions, but a single algorithm can be more accurate for some patient groups than others. A 2024 US federal rule makes healthcare providers liable when their use of such tools disadvantages protected groups. This project asks how that liability shapes two linked decisions: how AI developers set their models' accuracy across patient groups, and whether physicians rely on AI when treating different patients. Using game-theoretic models of the AI developer, the physician and patients, we identify when liability rules narrow, or unintentionally widen, gaps in care, and which policy tools would improve outcomes for every patient group.",
    },
    {
      heading: "Research highlights",
      body: [
        'Top-tier publication: "AI Model Design and Physician Liability" is forthcoming in Management Science, an ABDC A* and FT50/UTD24 journal.',
        "Protection can backfire: liability meant to protect disadvantaged patients can lead physicians to use AI less overall and, at moderate liability levels, to rely on it less for disadvantaged patients.",
        "A non-monotone effect: as liability rises, AI use for disadvantaged patients first falls, then recovers once developers invest to close the accuracy gap or switch to an equal-accuracy design.",
        "Equal accuracy is not enough: mandating equal accuracy across groups can leave both patient groups worse off, because it distorts developers' investment and physicians' usage decisions.",
        "Recognition: selected for the CHITA 2024 Doctoral Consortium (Washington, DC) and the INFORMS 2026 Annual Meeting; one of ten projects chosen for a lightning pitch at UWA's THRIVE 2026 health research exchange.",
      ].join("\n"),
    },
    {
      heading: "Research impact",
      body:
        "The findings give regulators, hospital leaders, AI developers and clinicians evidence for designing rules on clinical AI. They show that equalising algorithm accuracy and ensuring appropriate clinical use are separate goals. Performance standards therefore work best alongside tools that govern use, such as reimbursement design, outcome-based auditing and monitoring. The aim is AI that improves care for all patients, especially disadvantaged groups, rather than quietly reducing their access. The lessons extend to Australia and other jurisdictions developing rules for clinical AI, and to other algorithm-assisted decisions such as credit, hiring and judicial risk scoring.",
    },
    {
      heading: "Keywords",
      body:
        "healthcare AI; algorithmic bias; physician liability; human–AI interaction; health policy; game theory",
    },
  ],
  team: [
    { ...shujie, role: "Lead; UWA Business School and Centre for Business Data Analytics" },
    { name: "Shubhranshu Singh", role: "Collaborator; Carey Business School, Johns Hopkins University" },
    { name: "Tinglong Dai", role: "Collaborator; Carey Business School, Johns Hopkins University" },
  ],
  // TODO: add the URLs
  resources: [
    { label: "Accepted manuscript: AI Model Design and Physician Liability (SSRN)", href: "" },
    { label: "Project summary: Hopkins Business of Health Initiative", href: "" },
    { label: "UWA Research Repository profile", href: "" },
    { label: "Google Scholar", href: "" },
    { label: "ORCID", href: "" },
  ],
};

const assortmentPricing: Project = {
  title: "Smarter Assortment and Pricing When Customers Buy in Multiples",
  sections: [
    {
      heading: "Project description",
      body:
        "Retailers and online marketplaces must decide which products to offer and at what price. Standard consumer choice models assume each shopper buys one unit, yet for groceries, household goods and many online categories, customers often buy several. Ignoring this skews assortment and pricing decisions. This project builds choice models that capture how many units shoppers buy, not just which product, and develops efficient algorithms to choose assortments and prices together. The models are tested on transaction data from JD.com, one of China's largest e-commerce platforms, and extended to paid advertising, salesforce management and price competition.",
    },
    {
      heading: "Research highlights",
      body: [
        'Publication: "Joint Assortment and Price Optimization with Multiple Purchases", Production and Operations Management, 34(2): 187–204 (2025). (ABDC A* and FT50/UTD24)',
        "Better predictions on real data: on JD.com transaction data, the new choice framework fits and predicts better than existing multiple-purchase models, especially where extra variety adds less value for shoppers.",
        "Efficient algorithms: a polynomial-time algorithm finds optimal assortments and prices when customers are alike. When they differ, the problem is proved NP-hard, and an approximation scheme gives near-optimal solutions. With fixed costs, an algorithm guarantees at least half the optimal profit.",
        "Counter-intuitive insight: optimal prices and assortment size do not rise or fall steadily as customers' appetite for multiple purchases changes. Under price competition, a unique equilibrium exists.",
        "Ongoing extensions: working papers on inbound marketing and paid advertising, and on salesforce compensation and assignment under consumer choice models.",
      ].join("\n"),
    },
    {
      heading: "Research impact",
      body:
        "The work gives retailers, e-commerce platforms and consumer-goods brands practical tools to decide what to stock and how to price it when customers buy in multiples, a common pattern in grocery and online retail. Better-matched assortments and prices can lift profit, make better use of limited shelf and screen space, and give shoppers the variety they actually value. Because the algorithms run efficiently at scale, they suit the decision-support and pricing systems of large online marketplaces.",
    },
    {
      heading: "Keywords",
      body:
        "consumer choice models; assortment optimisation; pricing; revenue management; e-commerce; retail analytics",
    },
  ],
  team: [
    { ...shujie, role: "Lead; UWA Business School and Centre for Business Data Analytics" },
    { name: "Ruxian Wang", role: "Collaborator; Carey Business School, Johns Hopkins University" },
    { name: "Weili Xue", role: "Collaborator; Southeast University, China" },
    { name: "Xiaolin Xu", role: "Collaborator; Nanjing University, China" },
  ],
  resources: [
    { label: "Journal article: Joint Assortment and Price Optimization with Multiple Purchases (DOI)", href: "" },
    { label: "Repository record: UWA Research Repository", href: "" },
    { label: "Earlier working paper: Operations Management under Consumer Choice Models with Multiple Purchases (SSRN)", href: "" },
  ],
};

export const researchers: Record<string, ResearcherProp> = {
  "shujie-luan": {
    researcher: shujie,
    projects: [fairerClinicalAI, assortmentPricing],
  },
};