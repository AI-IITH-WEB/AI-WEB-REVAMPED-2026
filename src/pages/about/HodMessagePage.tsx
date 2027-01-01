import Portrait from "@/components/common/Portrait";
import SmartLink from "@/components/common/SmartLink";
import PageTemplate from "@/components/layout/PageTemplate";
import { usePageMeta } from "@/hooks/usePageMeta";

const HodMessagePage = () => {
  usePageMeta(
    "Message from HOD",
    "Message from the Head of the Department of Artificial Intelligence, IIT Hyderabad.",
    "/about/hod-message",
  );

  return (
    <PageTemplate
      title="Message from HOD"
      parent={{ title: "About", path: "/about" }}
    >
      <div className="grid gap-8 md:grid-cols-[14rem_1fr] md:gap-12">
        <div className="person">
          <Portrait
            src="/images/people/soumya-jana.webp"
            name="Soumya Jana"
            className="max-w-56"
          />
          <p className="mt-4">
            <SmartLink href="https://people.iith.ac.in/jana/">
              Prof. Soumya Jana
            </SmartLink>
          </p>
          <p className="text-muted">Head of the Department</p>
        </div>
        <div className="space-y-5">
          <p>
            Welcome to the Department of Artificial Intelligence at IIT
            Hyderabad, the first dedicated AI department in India, established
            in 2019. We offer a comprehensive range of academic programs,
            including BTech, MTech (2-year and 3-year), and PhD, with a
            curriculum rooted in programming, mathematical foundations, and
            cutting-edge AI applications. Our students explore diverse domains
            such as autonomous systems, healthcare technologies, natural
            language processing, computer vision, and more.
          </p>
          <p>
            At IIT Hyderabad, we prioritize real-world learning through
            immersive industry experiences. Our BTech students benefit from
            6-month, semester-long internships, while both BTech and MTech
            students can engage in summer internships or joint MTech positions
            with our industry partners. These hands-on opportunities equip
            students with practical expertise and essential professional skills,
            ensuring they are well-prepared to tackle complex, real-world
            challenges.
          </p>
          <p>
            We invite you to explore collaboration opportunities with our
            department, whether through our placement drives, internships, or
            industry partnerships. Together, we can foster innovation, drive
            growth, and shape the future of artificial intelligence.
          </p>
          <p>
            We look forward to building meaningful partnerships and advancing AI
            research and development with you.
          </p>
        </div>
      </div>
    </PageTemplate>
  );
};

export default HodMessagePage;
