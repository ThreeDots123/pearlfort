import TeamCard from "./card";

export default function Team() {
    return <div className="container-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-18">
        <h2 className="text-4xl font-heading font-semibold text-center mb-6 lg:mb-10">
            Meet Our Team <span className="text-[#110EF8]">Experts</span>
        </h2>

        <p className="text-sm max-w-2xl text-center mx-auto">Our team comprises some of the finest orthopedic specialists, united by passion for innovation and excellence. Backed by extensive expertise and unwavering dedication, they lead charge in delivering cutting-edge treatments and surgical advancement.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 content-center mt-8">
            <TeamCard name="Dr. Michael Ochegbe" role="MD, Pearl Fort Hospital" extra="Consultant Orthopedic Surgeon" image="/team/One.jpg" imgAlt="Dr. Musa Garba" />
            <TeamCard name="Dr. Sophia Johnson" role="Admin, Pearl Fort Hospital" extra="Consultant Orthopedic Surgeon" image="/team/Two.jpg" imgAlt="Dr. Sophia Johnson" />
            <TeamCard name="Dr. James Edward" role="Orthopedic Surgeon, Spine Unit" image="/team/Three.jpg" imgAlt="Dr. James Edward" />
            <TeamCard name="Nurse Jennifer Adetunji" role="Nursing Team" image="/team/Four.jpg" imgAlt="Nurse Jennifer Adetunji" />
            <div className="sm:col-start-1 lg:col-start-2">
                <TeamCard name="Nurse Abigail Michael" role="Nursing Team" image="/team/Five.jpg" imgAlt="Nurse Abigail Michael" />
            </div>
            <TeamCard name="Dr. Musa Garba" role="Fracture Specialist" image="/team/Six.jpg" imgAlt="Dr. Musa Garba" />
        </div>
    </div>
}