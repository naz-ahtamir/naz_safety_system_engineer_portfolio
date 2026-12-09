import type { Metadata } from "next";
import ProfilePhoto from "@/components/ProfilePhoto";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Nasaruddin, ST — Safety System Engineer Assistant with expertise in OHSMS auditing, hazard identification, risk assessment, and safety management systems in industrial environments.",
  alternates: {
    canonical: "https://www.nasaruddin-st.site/about",
  },
  openGraph: {
    title: "About — Nasaruddin, ST",
    description:
      "Safety System Engineer Assistant with expertise in OHSMS auditing, hazard identification, risk assessment, and safety management systems.",
    url: "https://www.nasaruddin-st.site/about",
  },
};

export default function AboutPage() {
  return (
    <div
      className="flex flex-col md:flex-row md:items-start gap-8 lg:gap-10 py-6 sm:py-8 lg:py-10"
      style={{ fontFamily: "var(--font-typewriter)" }}
    >
      {/* LEFT: photo column (stacked on mobile, sticky sidebar on tablet/desktop) */}
      <aside
        className="w-full max-w-[18rem] sm:max-w-[20rem] mx-auto md:mx-0 md:w-[15rem] lg:w-[20rem] xl:w-[26rem] md:max-w-none shrink-0 md:sticky md:top-8 md:self-start"
      >
        <ProfilePhoto />
        <p className="text-xs text-gray-400 mt-2 uppercase tracking-widest">
          Nasaruddin, ST
        </p>
      </aside>

      {/* RIGHT: scrollable article */}
      <article className="flex-1 space-y-8 sm:space-y-10 min-w-0">
        {/* Subtitle */}
        <section className="space-y-1">
          <p className="text-xs sm:text-sm uppercase tracking-wider text-gray-600 leading-relaxed">
            Safety Systems Engineer Assistant | Safety Compliance | OHSMS Auditor | Certified Trainer Lv 4 (BNSP) | Junior OHS Expert – Work Environment | Junior Industrial Hygienist | OHS Expert | OHS Digitalization (Web &amp; Systems)
          </p>
          <p className="text-xs text-gray-400 uppercase tracking-widest">
            Morowali, Central Sulawesi, Indonesia
          </p>
        </section>

        {/* Bio */}
        <section className="space-y-4 text-sm leading-relaxed lg:leading-snug">
          <p>
            I am an occupational health and safety professional who believes that effective safety management goes beyond meeting regulatory requirements; it is about building systems that genuinely protect people and support responsible operations. Guided by the principle “LIFE ABOVE ALL, NO SAFETY, NO WORK,” I approach safety through structured management systems, risk-based decision-making, consistent field implementation, and continuous improvement. Currently working as a Safety Systems Engineer Assistant in a complex industrial environment, I am involved in evaluating OHSMS performance, conducting audits, identifying hazards, assessing risks, and translating findings into practical improvements. My work also involves developing safety procedures, establishing equipment inspection protocols, supporting emergency preparedness, and delivering safety inductions, toolbox talks, and training to strengthen safety awareness and accountability across the workforce. Through collaboration, analytical thinking, and a hands-on approach, I strive to bridge the gap between safety standards and actual operational practices. Looking ahead, I aim to further develop my expertise in safety management systems, contribute to more effective and integrated OHS practices, and take on greater responsibilities in driving organizational improvement. I believe I can bring a combination of practical field experience, system-oriented thinking, initiative, and a strong commitment to continuous improvement to any organization I become part of. This commitment is also reflected in the principle “力行环保，造福人类，得道多助” — protecting the environment, contributing to the well-being of humanity, and believing that meaningful actions earn the support of others.</p>
        </section>
        
        {/* Selected Experience */}
        <section className="space-y-3">
          <h2 className="text-xs uppercase tracking-widest font-bold border-b border-black pb-1">
            Working Experiences
          </h2>
          <ul className="space-y-6 text-sm">
            {[
              {
                year: "August 2025 - Present",
                role: "Safety System Engineer Assistant",
                place: "PT QMB New Energy Materials, Morowali, Central Sulawesi, Indonesia",
                jobdesks: [
                  "Built the ERM System Information, a production system that digitizes Occupational Health and Safety processes under PP No. 50/2012, using NestJS, TypeScript, and PostgreSQL; used by 144 users across 57 divisions.",
                  "Conducted internal SMK3 audits across 65 divisions and workshops, identifying 1000+ findings and evaluating compliance against PP No. 50/2012, strengthening the company’s audit readiness.",
                  "Delivered safety induction and OHS training to new employees and contractors as a BNSP-certified trainer (Level IV), reaching 1,500+ employees (about 40 sessions per year), building safety awareness and consistent safe work practices.",
                  "Accompanied external audits and government inspections as auditee, preparing documentation and evidence and reviewing permits to work, maintaining legal compliance and safe contractor operations.",
                ],
              },
              {
                year: "November 2024 - August 2025",
                role: "Safety System Engineer Assistant",
                place: "PT. MEIMING New Energy Materials, Morowali, Central Sulawesi, Indonesia",
                jobdesks: [
                  "Supported the development of the OHS Management System and managed control documents (policies, hazard identification and risk assessment (IBPR), SOPs, work instructions, and forms), monitoring objectives, targets, and KPIs, ensuring documentation stays current and aligned with planned safety performance.",
                  "Prepared corrective action reports from internal and external SMK3 audits, accompanied internal audits, and consulted department owners on audit follow-up, coordinating document fulfillment and field implementation of SMK3, ensuring audit findings are closed on time.",
                  "Coordinated safety report, induction, training, and HSE administration staff, compiled weekly and monthly HSE performance reports, and delivered employee training and assessments, strengthening safety competence and transparent performance reporting.",
                  "Accompanied audits and inspections from government and third parties, reviewed permits to work for company and contractor activities, and coordinated compliance programs with area management and contractors, maintaining legal compliance and safe contractor operations.",
                ],
              },
              {
                year: "June 2024 - November 2024",
                role: "Safety Deputy Foreman",
                place: "PT. MEIMING New Energy Materials, Morowali, Central Sulawesi, Indonesia",
                jobdesks: [
                  "Planned and coordinated weekly and daily safety control programs, socialized them to all departments, and evaluated their implementation with improvement recommendations, ensuring consistent safety practices across the company and timely follow-up of findings.",
                  "Coordinated initial incident response, emergency handling, investigations, and reporting, and supported emergency drill programs, enabling faster response and continuous learning from every incident.",
                  "Coordinated inspections of PPE, safety equipment, permits to work, emergency facilities, and critical work areas, documenting findings to ensure compliance with government OHS regulations and company procedures, reducing the risk of incidents.",
                  "Accompanied OHS inspections from government and third parties, preparing documentation and evidence, maintaining audit readiness and compliance with external requirements.",
                ],
              },
              {
                year: "January 2024 - June 2024",
                role: "Safety Deputy Foreman",
                place: "PT. ESG New Energy Materials, Morowali, Central Sulawesi, Indonesia",
                jobdesks: [
                  "Planned and coordinated weekly and daily safety control programs, socialized them to all departments, and evaluated their implementation with improvement recommendations, ensuring consistent safety practices across the company and timely follow-up of findings.",
                  "Coordinated initial incident response, emergency handling, investigations, and reporting, and supported emergency drill programs, enabling faster response and continuous learning from every incident.",
                  "Coordinated inspections of PPE, safety equipment, permits to work, emergency facilities, and critical work areas, documenting findings to ensure compliance with government OHS regulations and company procedures, reducing the risk of incidents.",
                  "Accompanied OHS inspections from government and third parties, preparing documentation and evidence, maintaining audit readiness and compliance with external requirements.",
                ],
              },
              {
                year: "October 2023 - January 2024",
                role: "Safety Deputy Foreman",
                place: "PT QMB New Energy Materials, Morowali, Central Sulawesi, Indonesia",
                jobdesks: [
                  "Planned and coordinated weekly and daily safety control programs, socialized them to all departments, and evaluated their implementation with improvement recommendations, ensuring consistent safety practices across the company and timely follow-up of findings.",
                  "Coordinated initial incident response, emergency handling, investigations, and reporting, and supported emergency drill programs, enabling faster response and continuous learning from every incident.",
                  "Coordinated inspections of PPE, safety equipment, permits to work, emergency facilities, and critical work areas, documenting findings to ensure compliance with government OHS regulations and company procedures, reducing the risk of incidents.",
                  "Accompanied OHS inspections from government and third parties, preparing documentation and evidence, maintaining audit readiness and compliance with external requirements.",
                ],
              },
              {
                year: "December 2022 - October 2023",
                role: "Safety Control",
                place: "PT QMB New Energy Materials, Morowali, Central Sulawesi, Indonesia",
                jobdesks: [
                  "Carried out weekly and daily K3 inspection work instructions in the workplace and improved the execution of daily safety control programs, ensuring consistent safety practices and timely follow-up of findings.",
                  "Handled initial incident response, emergency handling, investigations, and reporting, and implemented corrective and preventive actions based on investigation results, reducing the likelihood of repeat incidents.",
                  "Conducted emergency response drills in the workplace, strengthening personnel readiness and the effectiveness of emergency procedures.",
                  "Performed inspections of PPE, safety equipment, permits to work, emergency facilities, and critical work areas, and implemented corrective and preventive actions based on the findings, keeping hazards controlled and facilities ready for use.",
                ],
              },
              {
                year: "April 2013 - September 2022",
                role: "Act. Branch Manager / Branch Manager / Account Receivable PIC",
                place: "PT. Nusantara Sakti Group (South Sulawesi & North Maluku, Indonesia)",
                placements: [
                  "Act. Branch Manager — Mangkutana, South Sulawesi, Indonesia (January 2022 - September 2022)",
                  "Account Receivable PIC — Mangkutana, South Sulawesi, Indonesia (June 2020 - January 2022)",
                  "Account Receivable PIC — Palopo, South Sulawesi, Indonesia (June 2018 - June 2020)",
                  "Branch Manager — Tana Toraja Regency, South Sulawesi, Indonesia (June 2017 - June 2018)",
                  "Account Receivable PIC — Makassar, South Sulawesi, Indonesia (June 2015 - June 2017)",
                  "Account Receivable PIC — Palopo, South Sulawesi, Indonesia (June 2015 - June 2016)",
                  "Account Receivable PIC — Ternate, North Maluku, Indonesia (June 2014 - June 2015)",
                  "Account Receivable PIC — Kecamatan Bacan, North Maluku, Indonesia (April 2013 - June 2014)",
                ],
                jobdesks: [
                  "Managed Accounts Receivable (AR) and Branch Operations across South Sulawesi and North Maluku, overseeing receivables management and branch/dealer operational activities.",
                  "Led Collection Teams of up to 20 collectors, coordinating daily collection activities and developing collection strategies that achieved approximately 90% of collection targets.",
                  "Developed Stakeholder Relationships by building and maintaining professional relationships with local authorities, dealers, and key stakeholders to support collection and operational activities.",
                  "Monitored and Reported Operational and Financial Performance to management, supporting Non-Performing Loan (NPL) control and driving improvements in branch and dealer performance.",
                ],
              },
              {
                year: "November 2011 - February 2013",
                role: "Warehouse Administrator",
                place: "Coca Cola Amatil (Third Party Contractor), Makassar, South Sulawesi, Indonesia",
                jobdesks: [
                  "Managed Spare Parts Warehouse Inventory, overseeing inventory availability and ensuring effective warehouse stock management.",
                  "Controlled Inventory Transactions, monitoring incoming and outgoing spare parts to maintain accurate stock movements and documentation.",
                  "Monitored Stock Levels and Inventory Accuracy, maintaining accurate inventory records and achieving inventory accuracy above 99%.",
                  "Coordinated Warehouse Operations and Reporting with relevant teams, preparing weekly and monthly inventory reports to support reliable stock control and operational efficiency.",
                ],
              },
            ].map((exp) => (
              <li key={exp.year + exp.role} className="flex items-start gap-2">
                <span className="text-gray-400 shrink-0">—</span>
                <div className="space-y-1.5">
                  <p className="text-black">{exp.year}</p>
                  <p className="uppercase tracking-wide font-medium">{exp.role}</p>
                  <p className="text-black">{exp.place}</p>
                  {"placements" in exp && exp.placements && (
                    <ul className="space-y-0.5 mt-1 text-xs text-gray-600">
                      {exp.placements.map((placement, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="shrink-0">–</span>
                          <span>{placement}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <ul className="space-y-0.5 mt-1">
                    {exp.jobdesks.map((jd, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-500">
                        <span className="shrink-0">·</span>
                        <span>{jd}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Education */}
        <section className="space-y-3">
          <h2 className="text-xs uppercase tracking-widest font-bold border-b border-black pb-1">
            Education
          </h2>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <span className="text-gray-400 shrink-0">—</span>
              Junior Occupational Health &amp; Safety Specialist - Workplace Environment, Indonesian Ministry of Manpower (Nov 2026)
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gray-400 shrink-0">—</span>
              Junior Industrial Hygienist, National Professional Certification Agency (BNSP) (Nov 2026)
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gray-400 shrink-0">—</span>
              Trainer of Trainers Level 4, National Professional Certification Agency (BNSP) (Oct 2026)
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gray-400 shrink-0">—</span>
              Occupational Health &amp; Safety Management System Auditor, Indonesian Ministry of Manpower (Nov 2023)
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gray-400 shrink-0">—</span>
              Occupational Health &amp; Safety Expert, Indonesian Ministry of Manpower (Nov 2022)
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gray-400 shrink-0">—</span>
              Bachelor of Industrial Engineering, Hasanuddin University, Makassar
            </li>
          </ul>
        </section>

        {/* Certifications
        <section className="space-y-3">
          <h2 className="text-xs uppercase tracking-widest font-bold border-b border-black pb-1">
            Certifications &amp; Training
          </h2>
          <ul className="space-y-1 text-sm">
            {[
              "Hazard Identification and Risk Assessment (HIRA)",
              "Job Safety Analysis (JSA)",
              "Lock Out Tag Out (LOTO) Procedures",
              "Fire Prevention and Emergency Response",
              "Confined Space Entry Safety",
              "Personal Protective Equipment (PPE) Management",
              "Incident Investigation and Root Cause Analysis",
              "Safety Audit and Inspection Techniques",
            ].map((cert) => (
              <li key={cert} className="flex items-start gap-2">
                <span className="text-gray-400 shrink-0">—</span>
                <span>{cert}</span>
              </li>
            ))}
          </ul>
        </section> */}

        {/* Skills */}
        <section className="space-y-3">
          <h2 className="text-xs uppercase tracking-widest font-bold border-b border-black pb-1">
            Skills
          </h2>
          <ul className="space-y-1 text-sm">
            {[
              "Audit and Compliance : OHSMS Auditing, Internal SMK3 Audit, Safety Compliance Audit, Audit Reporting",
              "Standards and Frameworks: ISO 45001:2018, ISO 9001:2015, ISO 31000:2018, SMK3 (PP 50/2012)",
              "Risk and Hazard Management : HIRADC, Job Safety Analysis, LOTO, MSDS, CSMS",
              "Training and Development : Safety Training, Safety Induction, Toolbox Meeting, TNA",
              "Emergency Management: Emergency Response Plan, Accident Investigation, Firefighting, First Aid",
              "Leadership : Safety Leadership",
              "Programming Languages : JavaScript, TypeScript",
              "Frontend Development : Next.js, React, Tailwind CSS, HTML/CSS",
              "Backend Development : NestJS, Node.js, REST API",
              "Database Management : PostgreSQL (Supabase), MongoDB",
              "Software Engineering & Tools : Git, GitHub, OHS System Digitalization",
            ].map((skill) => (
              <li key={skill} className="flex items-start gap-2">
                <span className="text-gray-400 shrink-0">—</span>
                <span>{skill}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Certifications */}
        <section className="space-y-3">
          <h2 className="text-xs uppercase tracking-widest font-bold border-b border-black pb-1">
            Certifications
          </h2>
          <ul className="space-y-1 text-sm">
            {[
              "Full Stack Software Engineering, Issued by RevoU (Nov 2026)",
              "Junior Occupational Health & Safety Specialist - Workplace Environment, Issued by Indonesian Ministry of Manpower (Nov 2026)",
              "Junior Industrial Hygienist, Issued by BNSP (Nov 2026)",
              "Training of Trainer Lv 4, Issued by BNSP (Oct 2026)",
              "OHS Management System Auditor, Issued by Indonesian Ministry of Manpower (Nov 2023)",
              "OHS Expert, Issued by Indonesian Ministry of Manpower (Nov 2022)",
            ].map((cert) => (
              <li key={cert} className="flex items-start gap-2">
                <span className="text-gray-400 shrink-0">—</span>
                <span>{cert}</span>
              </li>
            ))}
          </ul>
        </section>

      </article>
    </div>
  );
}
