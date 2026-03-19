const { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, WidthType, BorderStyle, AlignmentType } = require('docx');
const fs = require('fs');

async function createDocument() {
    const doc = new Document({
        sections: [{
            properties: {},
            children: [
                // Title
                new Paragraph({
                    children: [new TextRun({ text: "CARBONNEX WEBSITE CONTENT DOCUMENT", bold: true, size: 48 })],
                    heading: HeadingLevel.TITLE,
                    alignment: AlignmentType.CENTER,
                }),
                new Paragraph({
                    children: [new TextRun({ text: "For Content Writing Team Review", italics: true, size: 24 })],
                    alignment: AlignmentType.CENTER,
                }),
                new Paragraph({ children: [new TextRun({ text: "Date Generated: January 27, 2026", size: 20 })], alignment: AlignmentType.CENTER }),
                new Paragraph({ children: [] }),

                // HOME PAGE
                new Paragraph({ children: [new TextRun({ text: "HOME PAGE", bold: true, size: 36 })], heading: HeadingLevel.HEADING_1 }),

                // Hero Section
                new Paragraph({ children: [new TextRun({ text: "Hero Section", bold: true, size: 28 })], heading: HeadingLevel.HEADING_2 }),
                new Paragraph({ children: [new TextRun({ text: "Badge: ", bold: true }), new TextRun("Leading ESG Consultancy")] }),
                new Paragraph({ children: [new TextRun({ text: "Title: ", bold: true }), new TextRun("Transform Your Carbon Footprint Into Competitive Advantage")] }),
                new Paragraph({ children: [new TextRun({ text: "Subtitle: ", bold: true }), new TextRun("Comprehensive ESG solutions for modern enterprises")] }),
                new Paragraph({ children: [new TextRun({ text: "Primary CTA: ", bold: true }), new TextRun("Start Your ESG Journey")] }),
                new Paragraph({ children: [new TextRun({ text: "Secondary CTA: ", bold: true }), new TextRun("Explore Services")] }),
                new Paragraph({ children: [] }),

                // Beta Banner
                new Paragraph({ children: [new TextRun({ text: "Beta Banner", bold: true, size: 28 })], heading: HeadingLevel.HEADING_2 }),
                new Paragraph({ children: [new TextRun({ text: "Badge: ", bold: true }), new TextRun("Coming Soon")] }),
                new Paragraph({ children: [new TextRun({ text: "Title: ", bold: true }), new TextRun("CarbonNex Compliance Automation Platform")] }),
                new Paragraph({ children: [new TextRun({ text: "Description: ", bold: true }), new TextRun("Our AI-powered compliance automation and advisory software is launching soon. Be among the first to experience seamless BRSR reporting.")] }),
                new Paragraph({ children: [new TextRun({ text: "CTA: ", bold: true }), new TextRun("Join Waitlist")] }),
                new Paragraph({ children: [] }),

                // What is ESG Section
                new Paragraph({ children: [new TextRun({ text: "What is ESG Section", bold: true, size: 28 })], heading: HeadingLevel.HEADING_2 }),
                new Paragraph({ children: [new TextRun({ text: "Badge: ", bold: true }), new TextRun("Understanding ESG")] }),
                new Paragraph({ children: [new TextRun({ text: "Title: ", bold: true }), new TextRun("What is ESG Reporting?")] }),
                new Paragraph({ children: [new TextRun({ text: "Subtitle: ", bold: true }), new TextRun("A structured framework for organizations to disclose their environmental, social, and governance practices")] }),
                new Paragraph({ children: [] }),
                new Paragraph({ children: [new TextRun({ text: "Paragraph 1:", bold: true })] }),
                new Paragraph({ children: [new TextRun("ESG Reporting includes a framework for organizations to display their environmental, social, and governance practices along with their impacts and influence. The reporting aims to provide transparency on how an organization manages various ESG risks and opportunities.")] }),
                new Paragraph({ children: [] }),
                new Paragraph({ children: [new TextRun({ text: "Paragraph 2:", bold: true })] }),
                new Paragraph({ children: [new TextRun("ESG frameworks give a structured blueprint ensuring consistency and coherence in the sustainability landscape. ESG Reporting functions as a conduit for companies to communicate their progress to potential investors.")] }),
                new Paragraph({ children: [] }),

                // ESG Pillars
                new Paragraph({ children: [new TextRun({ text: "ESG Pillars", bold: true, size: 24 })], heading: HeadingLevel.HEADING_3 }),
                new Paragraph({ children: [new TextRun({ text: "Environmental: ", bold: true }), new TextRun("Carbon Footprint, Waste Management, Water Usage, Energy Efficiency")] }),
                new Paragraph({ children: [new TextRun({ text: "Social: ", bold: true }), new TextRun("Labor Standards, Community Engagement, Human Rights, Employee Safety")] }),
                new Paragraph({ children: [new TextRun({ text: "Governance: ", bold: true }), new TextRun("Board Diversity, Ethical Conduct, Risk Management, Transparency")] }),
                new Paragraph({ children: [] }),

                // Scope Data
                new Paragraph({ children: [new TextRun({ text: "Scope Definitions", bold: true, size: 24 })], heading: HeadingLevel.HEADING_3 }),
                new Paragraph({ children: [new TextRun({ text: "Scope 1 (Direct Emissions): ", bold: true }), new TextRun("Emissions from sources that an organization owns or controls directly.")] }),
                new Paragraph({ children: [new TextRun({ text: "Scope 2 (Indirect Energy): ", bold: true }), new TextRun("Emissions that a company causes indirectly when the energy it purchases and uses is produced.")] }),
                new Paragraph({ children: [new TextRun({ text: "Scope 3 (Value Chain): ", bold: true }), new TextRun("Emissions that are not produced by the company itself, but by those that it's indirectly responsible for, up and down its value chain.")] }),
                new Paragraph({ children: [] }),

                // Services Section
                new Paragraph({ children: [new TextRun({ text: "Services Section", bold: true, size: 28 })], heading: HeadingLevel.HEADING_2 }),
                new Paragraph({ children: [new TextRun({ text: "Badge: ", bold: true }), new TextRun("Our Services")] }),
                new Paragraph({ children: [new TextRun({ text: "Title: ", bold: true }), new TextRun("Comprehensive ESG Solutions")] }),
                new Paragraph({ children: [new TextRun({ text: "Subtitle: ", bold: true }), new TextRun("End-to-end carbon management and sustainability services for your organization")] }),
                new Paragraph({ children: [] }),
                new Paragraph({ children: [new TextRun({ text: "Scope 1 Emissions: ", bold: true }), new TextRun("Direct emissions from owned or controlled sources")] }),
                new Paragraph({ children: [new TextRun({ text: "Scope 2 Emissions: ", bold: true }), new TextRun("Indirect emissions from purchased energy")] }),
                new Paragraph({ children: [new TextRun({ text: "Scope 3 Emissions: ", bold: true }), new TextRun("All other indirect emissions in value chain")] }),
                new Paragraph({ children: [new TextRun({ text: "ESG Advisory: ", bold: true }), new TextRun("Strategic guidance for environmental, social, and governance goals")] }),
                new Paragraph({ children: [new TextRun({ text: "Compliance Reporting: ", bold: true }), new TextRun("Automated reporting for global standards")] }),
                new Paragraph({ children: [new TextRun({ text: "Carbon Accounting: ", bold: true }), new TextRun("Precise calculation and tracking of GHG footprint")] }),
                new Paragraph({ children: [] }),

                // Infographic Section
                new Paragraph({ children: [new TextRun({ text: "Infographic Section", bold: true, size: 28 })], heading: HeadingLevel.HEADING_2 }),
                new Paragraph({ children: [new TextRun({ text: "Badge: ", bold: true }), new TextRun("Carbon Intelligence")] }),
                new Paragraph({ children: [new TextRun({ text: "Title: ", bold: true }), new TextRun("Global Emissions by Sector")] }),
                new Paragraph({ children: [new TextRun({ text: "Description: ", bold: true }), new TextRun("Understanding where emissions come from is the first step to reducing them. Our platform provides granular insights into your industry-specific footprint.")] }),
                new Paragraph({ children: [new TextRun({ text: "Sectors: ", bold: true }), new TextRun("Energy, Transport, Industry, Agriculture, Buildings")] }),
                new Paragraph({ children: [] }),

                // Process Section
                new Paragraph({ children: [new TextRun({ text: "Process Section", bold: true, size: 28 })], heading: HeadingLevel.HEADING_2 }),
                new Paragraph({ children: [new TextRun({ text: "Badge: ", bold: true }), new TextRun("How We Work")] }),
                new Paragraph({ children: [new TextRun({ text: "Title: ", bold: true }), new TextRun("Our Proven Process")] }),
                new Paragraph({ children: [new TextRun({ text: "Subtitle: ", bold: true }), new TextRun("A systematic approach to achieving your ESG and net-zero goals")] }),
                new Paragraph({ children: [] }),
                new Paragraph({ children: [new TextRun({ text: "Step 1 - Discovery: ", bold: true }), new TextRun("Comprehensive assessment of current ESG status and emission sources")] }),
                new Paragraph({ children: [new TextRun({ text: "Step 2 - Data Collection: ", bold: true }), new TextRun("Gather activity data from all emission sources across operations")] }),
                new Paragraph({ children: [new TextRun({ text: "Step 3 - Analysis: ", bold: true }), new TextRun("Calculate emissions using GHG Protocol methodologies")] }),
                new Paragraph({ children: [new TextRun({ text: "Step 4 - Strategy: ", bold: true }), new TextRun("Develop reduction roadmap with science-based targets")] }),
                new Paragraph({ children: [new TextRun({ text: "Step 5 - Implementation: ", bold: true }), new TextRun("Deploy CarbonNex platform for continuous monitoring")] }),
                new Paragraph({ children: [new TextRun({ text: "Step 6 - Verification: ", bold: true }), new TextRun("Third-party audit and certification of your emissions data")] }),
                new Paragraph({ children: [] }),

                // Regulations Section
                new Paragraph({ children: [new TextRun({ text: "Regulations Section", bold: true, size: 28 })], heading: HeadingLevel.HEADING_2 }),
                new Paragraph({ children: [new TextRun({ text: "Badge: ", bold: true }), new TextRun("Compliance")] }),
                new Paragraph({ children: [new TextRun({ text: "Title: ", bold: true }), new TextRun("Global ESG Regulations")] }),
                new Paragraph({ children: [new TextRun({ text: "Subtitle: ", bold: true }), new TextRun("Stay compliant with evolving ESG reporting requirements worldwide")] }),
                new Paragraph({ children: [] }),
                new Paragraph({ children: [new TextRun({ text: "European Union - CSRD: ", bold: true }), new TextRun("Corporate Sustainability Reporting Directive requires detailed ESG disclosures")] }),
                new Paragraph({ children: [new TextRun({ text: "United States - SEC Climate Rules: ", bold: true }), new TextRun("SEC Climate Disclosure Rules for public companies")] }),
                new Paragraph({ children: [new TextRun({ text: "India - BRSR: ", bold: true }), new TextRun("SEBI-mandated BRSR reporting for top listed companies")] }),
                new Paragraph({ children: [new TextRun({ text: "United Kingdom - SECR: ", bold: true }), new TextRun("Streamlined Energy and Carbon Reporting (SECR) framework")] }),
                new Paragraph({ children: [] }),

                // Frameworks Section
                new Paragraph({ children: [new TextRun({ text: "Frameworks Section", bold: true, size: 28 })], heading: HeadingLevel.HEADING_2 }),
                new Paragraph({ children: [new TextRun({ text: "Badge: ", bold: true }), new TextRun("Standards")] }),
                new Paragraph({ children: [new TextRun({ text: "Title: ", bold: true }), new TextRun("Frameworks We Support")] }),
                new Paragraph({ children: [new TextRun({ text: "Subtitle: ", bold: true }), new TextRun("We help you report against all major ESG frameworks and standards")] }),
                new Paragraph({ children: [] }),
                new Paragraph({ children: [new TextRun({ text: "GRI: ", bold: true }), new TextRun("Global Reporting Initiative")] }),
                new Paragraph({ children: [new TextRun({ text: "TCFD: ", bold: true }), new TextRun("Task Force on Climate-related Financial Disclosures")] }),
                new Paragraph({ children: [new TextRun({ text: "SASB: ", bold: true }), new TextRun("Sustainability Accounting Standards Board")] }),
                new Paragraph({ children: [new TextRun({ text: "CDP: ", bold: true }), new TextRun("Carbon Disclosure Project")] }),
                new Paragraph({ children: [new TextRun({ text: "BRSR: ", bold: true }), new TextRun("Business Responsibility and Sustainability Reporting")] }),
                new Paragraph({ children: [new TextRun({ text: "SDG: ", bold: true }), new TextRun("Sustainable Development Goals")] }),
                new Paragraph({ children: [] }),

                // CTA Section
                new Paragraph({ children: [new TextRun({ text: "CTA Section", bold: true, size: 28 })], heading: HeadingLevel.HEADING_2 }),
                new Paragraph({ children: [new TextRun({ text: "Badge: ", bold: true }), new TextRun("Get Started")] }),
                new Paragraph({ children: [new TextRun({ text: "Title: ", bold: true }), new TextRun("Ready to Begin Your Sustainability Journey?")] }),
                new Paragraph({ children: [new TextRun({ text: "Subtitle: ", bold: true }), new TextRun("Join 150+ companies that have transformed their ESG reporting and reduced their carbon footprint with CarbonNex.")] }),
                new Paragraph({ children: [new TextRun({ text: "Primary CTA: ", bold: true }), new TextRun("Schedule Free Consultation")] }),
                new Paragraph({ children: [new TextRun({ text: "Secondary CTA: ", bold: true }), new TextRun("Download ESG Guide")] }),
                new Paragraph({ children: [] }),

                // PAGE BREAK
                new Paragraph({ children: [new TextRun({ text: "═".repeat(70) })] }),
                new Paragraph({ children: [] }),

                // ABOUT PAGE
                new Paragraph({ children: [new TextRun({ text: "ABOUT PAGE", bold: true, size: 36 })], heading: HeadingLevel.HEADING_1 }),

                // Hero
                new Paragraph({ children: [new TextRun({ text: "Hero Section", bold: true, size: 28 })], heading: HeadingLevel.HEADING_2 }),
                new Paragraph({ children: [new TextRun({ text: "Badge: ", bold: true }), new TextRun("About CarbonNex")] }),
                new Paragraph({ children: [new TextRun({ text: "Title: ", bold: true }), new TextRun("Changing the World's Climattude")] }),
                new Paragraph({ children: [new TextRun({ text: "Description: ", bold: true }), new TextRun("We are a leading ESG consultancy firm helping organizations measure, manage, and reduce their environmental impact through innovative technology and expert guidance.")] }),
                new Paragraph({ children: [] }),

                // Mission
                new Paragraph({ children: [new TextRun({ text: "Mission Section", bold: true, size: 28 })], heading: HeadingLevel.HEADING_2 }),
                new Paragraph({ children: [new TextRun({ text: "Title: ", bold: true }), new TextRun("Our Mission")] }),
                new Paragraph({ children: [new TextRun({ text: "Description: ", bold: true }), new TextRun("To make ESG compliance accessible, transparent, and actionable for businesses of all sizes. We combine expert consultancy with cutting-edge technology to drive meaningful environmental impact and help organizations achieve their sustainability goals.")] }),
                new Paragraph({ children: [] }),
                new Paragraph({ children: [new TextRun({ text: "Mission Points:", bold: true })] }),
                new Paragraph({ children: [new TextRun("• Democratize access to ESG expertise")] }),
                new Paragraph({ children: [new TextRun("• Simplify complex compliance requirements")] }),
                new Paragraph({ children: [new TextRun("• Drive measurable environmental impact")] }),
                new Paragraph({ children: [new TextRun("• Enable data-driven sustainability decisions")] }),
                new Paragraph({ children: [] }),

                // Vision
                new Paragraph({ children: [new TextRun({ text: "Vision Section", bold: true, size: 28 })], heading: HeadingLevel.HEADING_2 }),
                new Paragraph({ children: [new TextRun({ text: "Title: ", bold: true }), new TextRun("Our Vision")] }),
                new Paragraph({ children: [new TextRun({ text: "Description: ", bold: true }), new TextRun("A world where every business operates sustainably, contributing to a healthier planet and thriving communities. We envision being the global leader in ESG transformation, setting new standards for environmental accountability.")] }),
                new Paragraph({ children: [] }),
                new Paragraph({ children: [new TextRun({ text: "Vision Points:", bold: true })] }),
                new Paragraph({ children: [new TextRun("• Net-zero economy by 2050")] }),
                new Paragraph({ children: [new TextRun("• 100% transparency in corporate emissions")] }),
                new Paragraph({ children: [new TextRun("• Sustainability as a competitive advantage")] }),
                new Paragraph({ children: [new TextRun("• Climate action at the core of business strategy")] }),
                new Paragraph({ children: [] }),

                // Our Story
                new Paragraph({ children: [new TextRun({ text: "Our Story Section", bold: true, size: 28 })], heading: HeadingLevel.HEADING_2 }),
                new Paragraph({ children: [new TextRun({ text: "Badge: ", bold: true }), new TextRun("Our Journey")] }),
                new Paragraph({ children: [new TextRun({ text: "Title: ", bold: true }), new TextRun("Our Story")] }),
                new Paragraph({ children: [] }),
                new Paragraph({ children: [new TextRun({ text: "Paragraph 1:", bold: true })] }),
                new Paragraph({ children: [new TextRun("Founded in 2020, CarbonNex emerged from a shared vision between environmental scientists and technology innovators. What began as a small research initiative focused on accurate carbon measurement has grown into a global consultancy trusted by enterprises worldwide.")] }),
                new Paragraph({ children: [] }),
                new Paragraph({ children: [new TextRun({ text: "Paragraph 2:", bold: true })] }),
                new Paragraph({ children: [new TextRun("We recognized early on that for sustainability to be truly effective, it had to be measurable, transparent, and integrated into core business strategy. The gap between corporate intentions and environmental impact was often bridged by complex data challenges—challenges we set out to solve.")] }),
                new Paragraph({ children: [] }),
                new Paragraph({ children: [new TextRun({ text: "Paragraph 3:", bold: true })] }),
                new Paragraph({ children: [new TextRun("Today, CarbonNex stands at the forefront of the ESG revolution. Our journey has been defined by a relentless pursuit of scientific rigor and technological excellence. From our first client partnership to enabling net-zero transitions for Industry 500 companies, our commitment remains unchanged: to empower businesses to turn their carbon footprint into a competitive advantage, leaving a lasting legacy for generations to come.")] }),
                new Paragraph({ children: [] }),

                // What We Do
                new Paragraph({ children: [new TextRun({ text: "What We Do Section", bold: true, size: 28 })], heading: HeadingLevel.HEADING_2 }),
                new Paragraph({ children: [new TextRun({ text: "Badge: ", bold: true }), new TextRun("What We Do")] }),
                new Paragraph({ children: [new TextRun({ text: "Title: ", bold: true }), new TextRun("Comprehensive ESG & Carbon Solutions")] }),
                new Paragraph({ children: [new TextRun({ text: "Subtitle: ", bold: true }), new TextRun("End-to-end services covering the entire spectrum of environmental sustainability")] }),
                new Paragraph({ children: [] }),
                new Paragraph({ children: [new TextRun({ text: "Carbon Emissions Management: ", bold: true }), new TextRun("Complete Scope 1, 2, and 3 emissions tracking, calculation, and reduction strategies using GHG Protocol methodologies.")] }),
                new Paragraph({ children: [new TextRun({ text: "ESG Reporting & Assurance: ", bold: true }), new TextRun("Sustainability reporting aligned with GRI, TCFD, SASB, and regional frameworks like BRSR with third-party verification.")] }),
                new Paragraph({ children: [new TextRun({ text: "Net-Zero Strategy: ", bold: true }), new TextRun("Science-based target setting, decarbonization roadmaps, and implementation support to achieve net-zero goals.")] }),
                new Paragraph({ children: [new TextRun({ text: "Supply Chain Sustainability: ", bold: true }), new TextRun("Supplier engagement, Scope 3 mapping, and value chain decarbonization programs for comprehensive impact.")] }),
                new Paragraph({ children: [] }),

                // Why Choose Us
                new Paragraph({ children: [new TextRun({ text: "Why Choose Us Section", bold: true, size: 28 })], heading: HeadingLevel.HEADING_2 }),
                new Paragraph({ children: [new TextRun({ text: "Badge: ", bold: true }), new TextRun("Why CarbonNex")] }),
                new Paragraph({ children: [new TextRun({ text: "Title: ", bold: true }), new TextRun("What Sets Us Apart")] }),
                new Paragraph({ children: [new TextRun({ text: "Subtitle: ", bold: true }), new TextRun("Trusted by organizations for ESG excellence")] }),
                new Paragraph({ children: [] }),
                new Paragraph({ children: [new TextRun({ text: "🎯 Domain Expertise: ", bold: true }), new TextRun("Deep knowledge in carbon markets, ESG regulations, and sustainability frameworks across industries.")] }),
                new Paragraph({ children: [new TextRun({ text: "🔬 Scientific Rigor: ", bold: true }), new TextRun("All our methodologies are aligned with IPCC guidelines and GHG Protocol standards.")] }),
                new Paragraph({ children: [new TextRun({ text: "⚡ Digital-First Approach: ", bold: true }), new TextRun("Proprietary CarbonNex platform for real-time tracking, automated reporting, and data validation.")] }),
                new Paragraph({ children: [new TextRun({ text: "🌍 Global Coverage: ", bold: true }), new TextRun("Expertise in regulations across EU, US, UK, India, and emerging markets.")] }),
                new Paragraph({ children: [new TextRun({ text: "🤝 End-to-End Support: ", bold: true }), new TextRun("From baseline assessment to third-party verification, we handle the complete ESG journey.")] }),
                new Paragraph({ children: [new TextRun({ text: "📊 Data-Driven Insights: ", bold: true }), new TextRun("Advanced analytics to identify reduction opportunities and benchmark against industry peers.")] }),
                new Paragraph({ children: [] }),

                // Team
                new Paragraph({ children: [new TextRun({ text: "Team Section", bold: true, size: 28 })], heading: HeadingLevel.HEADING_2 }),
                new Paragraph({ children: [new TextRun({ text: "Badge: ", bold: true }), new TextRun("Leadership")] }),
                new Paragraph({ children: [new TextRun({ text: "Title: ", bold: true }), new TextRun("Meet Our Team")] }),
                new Paragraph({ children: [new TextRun({ text: "Subtitle: ", bold: true }), new TextRun("Industry veterans with deep expertise in sustainability and climate science")] }),
                new Paragraph({ children: [] }),
                new Paragraph({ children: [new TextRun({ text: "Dr. Priya Sharma - CEO & Founder: ", bold: true }), new TextRun("Climate Science & Policy")] }),
                new Paragraph({ children: [new TextRun({ text: "Rajesh Kumar - Chief Technology Officer: ", bold: true }), new TextRun("Carbon Analytics & AI")] }),
                new Paragraph({ children: [new TextRun({ text: "Anita Desai - Head of ESG Advisory: ", bold: true }), new TextRun("Sustainability Strategy")] }),
                new Paragraph({ children: [new TextRun({ text: "Michael Chen - Director of Operations: ", bold: true }), new TextRun("GHG Protocol & Verification")] }),
                new Paragraph({ children: [] }),

                // Certifications
                new Paragraph({ children: [new TextRun({ text: "Certifications Section", bold: true, size: 28 })], heading: HeadingLevel.HEADING_2 }),
                new Paragraph({ children: [new TextRun({ text: "Badge: ", bold: true }), new TextRun("Credentials")] }),
                new Paragraph({ children: [new TextRun({ text: "Title: ", bold: true }), new TextRun("Our Certifications & Expertise")] }),
                new Paragraph({ children: [] }),
                new Paragraph({ children: [new TextRun("• ISO 14064 Lead Verifier")] }),
                new Paragraph({ children: [new TextRun("• GHG Protocol Certified")] }),
                new Paragraph({ children: [new TextRun("• CDP Accredited Partner")] }),
                new Paragraph({ children: [new TextRun("• BRSR Framework Expert")] }),
                new Paragraph({ children: [new TextRun("• Science-Based Targets Certified")] }),
                new Paragraph({ children: [new TextRun("• TCFD Aligned Reporting")] }),
                new Paragraph({ children: [] }),

                // About CTA
                new Paragraph({ children: [new TextRun({ text: "CTA Section", bold: true, size: 28 })], heading: HeadingLevel.HEADING_2 }),
                new Paragraph({ children: [new TextRun({ text: "Title: ", bold: true }), new TextRun("Ready to Partner With Us?")] }),
                new Paragraph({ children: [new TextRun({ text: "Subtitle: ", bold: true }), new TextRun("Join 150+ organizations that trust CarbonNex for their ESG transformation journey")] }),
                new Paragraph({ children: [new TextRun({ text: "Primary CTA: ", bold: true }), new TextRun("Schedule Consultation")] }),
                new Paragraph({ children: [new TextRun({ text: "Secondary CTA: ", bold: true }), new TextRun("Explore Services")] }),
                new Paragraph({ children: [] }),

                // PAGE BREAK
                new Paragraph({ children: [new TextRun({ text: "═".repeat(70) })] }),
                new Paragraph({ children: [] }),

                // CONTACT PAGE
                new Paragraph({ children: [new TextRun({ text: "CONTACT PAGE", bold: true, size: 36 })], heading: HeadingLevel.HEADING_1 }),
                new Paragraph({ children: [new TextRun({ text: "Hero Title: ", bold: true }), new TextRun("Get In Touch")] }),
                new Paragraph({ children: [new TextRun({ text: "Hero Subtitle: ", bold: true }), new TextRun("Let's start your sustainability journey together")] }),
                new Paragraph({ children: [new TextRun({ text: "Form Title: ", bold: true }), new TextRun("Send us a Message")] }),
                new Paragraph({ children: [new TextRun({ text: "Form Fields: ", bold: true }), new TextRun("Name, Email, Company, Message")] }),
                new Paragraph({ children: [new TextRun({ text: "Submit Button: ", bold: true }), new TextRun("Send Message")] }),
                new Paragraph({ children: [new TextRun({ text: "Success Message: ", bold: true }), new TextRun("Thank you for your message! We will get back to you soon.")] }),
                new Paragraph({ children: [] }),

                // PAGE BREAK
                new Paragraph({ children: [new TextRun({ text: "═".repeat(70) })] }),
                new Paragraph({ children: [] }),

                // RESOURCES PAGE
                new Paragraph({ children: [new TextRun({ text: "RESOURCES PAGE", bold: true, size: 36 })], heading: HeadingLevel.HEADING_1 }),
                new Paragraph({ children: [new TextRun({ text: "Badge: ", bold: true }), new TextRun("Knowledge Hub")] }),
                new Paragraph({ children: [new TextRun({ text: "Title: ", bold: true }), new TextRun("ESG Resources & Insights")] }),
                new Paragraph({ children: [new TextRun({ text: "Description: ", bold: true }), new TextRun("Expert knowledge, guides, and tools to accelerate your sustainability journey")] }),
                new Paragraph({ children: [] }),

                // Glossary
                new Paragraph({ children: [new TextRun({ text: "ESG Glossary", bold: true, size: 28 })], heading: HeadingLevel.HEADING_2 }),
                new Paragraph({ children: [new TextRun({ text: "ESG: ", bold: true }), new TextRun("Environmental, Social, and Governance - a framework for evaluating corporate sustainability.")] }),
                new Paragraph({ children: [new TextRun({ text: "GHG Protocol: ", bold: true }), new TextRun("The most widely used international accounting tool for greenhouse gas emissions.")] }),
                new Paragraph({ children: [new TextRun({ text: "Scope 1: ", bold: true }), new TextRun("Direct emissions from owned or controlled sources.")] }),
                new Paragraph({ children: [new TextRun({ text: "Scope 2: ", bold: true }), new TextRun("Indirect emissions from purchased electricity, steam, heating, and cooling.")] }),
                new Paragraph({ children: [new TextRun({ text: "Scope 3: ", bold: true }), new TextRun("All other indirect emissions in your value chain.")] }),
                new Paragraph({ children: [new TextRun({ text: "BRSR: ", bold: true }), new TextRun("Business Responsibility and Sustainability Reporting - mandatory for top 1000 listed companies in India.")] }),
                new Paragraph({ children: [new TextRun({ text: "Net Zero: ", bold: true }), new TextRun("Achieving a balance between carbon emissions produced and removed from atmosphere.")] }),
                new Paragraph({ children: [new TextRun({ text: "Carbon Credits: ", bold: true }), new TextRun("Tradeable certificates representing the right to emit one tonne of CO2.")] }),
                new Paragraph({ children: [] }),

                // FAQs
                new Paragraph({ children: [new TextRun({ text: "Frequently Asked Questions", bold: true, size: 28 })], heading: HeadingLevel.HEADING_2 }),
                new Paragraph({ children: [new TextRun({ text: "Q: What is ESG Reporting?", bold: true })] }),
                new Paragraph({ children: [new TextRun("A: ESG Reporting is a framework for organizations to disclose their environmental, social, and governance practices.")] }),
                new Paragraph({ children: [] }),
                new Paragraph({ children: [new TextRun({ text: "Q: Why is carbon accounting important?", bold: true })] }),
                new Paragraph({ children: [new TextRun("A: Carbon accounting helps organizations measure their greenhouse gas emissions and identify reduction opportunities.")] }),
                new Paragraph({ children: [] }),
                new Paragraph({ children: [new TextRun({ text: "Q: What are Scope 1, 2, and 3 emissions?", bold: true })] }),
                new Paragraph({ children: [new TextRun("A: Scope 1 covers direct emissions. Scope 2 covers indirect from energy. Scope 3 includes all value chain emissions.")] }),
                new Paragraph({ children: [] }),
                new Paragraph({ children: [new TextRun({ text: "Q: How long does ESG compliance take?", bold: true })] }),
                new Paragraph({ children: [new TextRun("A: Initial baseline assessment typically takes 4-8 weeks, with ongoing reporting cycles.")] }),
                new Paragraph({ children: [] }),

                // Newsletter
                new Paragraph({ children: [new TextRun({ text: "Newsletter Section", bold: true, size: 28 })], heading: HeadingLevel.HEADING_2 }),
                new Paragraph({ children: [new TextRun({ text: "Title: ", bold: true }), new TextRun("Stay Updated on ESG Trends")] }),
                new Paragraph({ children: [new TextRun({ text: "Description: ", bold: true }), new TextRun("Subscribe to our newsletter for the latest insights, regulatory updates, and best practices in sustainability.")] }),
                new Paragraph({ children: [new TextRun({ text: "Button: ", bold: true }), new TextRun("Subscribe")] }),
                new Paragraph({ children: [] }),

                // PAGE BREAK
                new Paragraph({ children: [new TextRun({ text: "═".repeat(70) })] }),
                new Paragraph({ children: [] }),

                // End Note
                new Paragraph({ children: [new TextRun({ text: "END OF DOCUMENT", bold: true, size: 28 })], alignment: AlignmentType.CENTER }),
                new Paragraph({ children: [new TextRun({ text: "Please refer to the full markdown version for complete service pages content.", italics: true })], alignment: AlignmentType.CENTER }),
            ],
        }],
    });

    const buffer = await Packer.toBuffer(doc);
    fs.writeFileSync('CarbonNex_Website_Content.docx', buffer);
    console.log('DOCX file created successfully!');
}

createDocument();
