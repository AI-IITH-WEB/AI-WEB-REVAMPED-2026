import PageHeader from "@/components/common/PageHeader";
import Portrait from "@/components/common/Portrait";
import Section from "@/components/common/Section";
import SmartLink from "@/components/common/SmartLink";
import { programmes } from "@/data/programs";
import { SITE_ORIGIN } from "@/data/site";
import { usePageMeta } from "@/hooks/usePageMeta";
import { publicUrl } from "@/utils/links";

const AboutPage = () => {
  usePageMeta(
    "About",
    "The Department of Artificial Intelligence at IIT Hyderabad, founded in 2019, offers B.Tech, M.Tech and PhD programs in AI. Read about its mission and the message from the Head.",
    "/about",
  );

  return (
    <>
      <PageHeader title="Department of Artificial Intelligence" path="/about">
        <p>
          India&rsquo;s first dedicated AI department, established in 2019 at
          the Indian Institute of Technology Hyderabad.
        </p>
      </PageHeader>

      <Section id="about-us" title="About us">
        <div className="grid items-start gap-10 lg:grid-cols-[5fr_6fr]">
          <div className="space-y-5">
            <p>
              The Department of Artificial Intelligence (AI) at IIT Hyderabad,
              founded in 2019, is dedicated to providing cutting-edge academic
              programs that equip students with a deep understanding of AI
              theory and practical applications. With a strong focus on
              fostering innovation and research, the department aims to build a
              comprehensive ecosystem that nurtures future leaders and pioneers
              in the field of Artificial Intelligence.
            </p>
            <p>
              The department launched the BTech in AI program in 2019, making it
              the first of its kind in India and only the third globally,
              following similar initiatives at MIT and CMU.
            </p>
            <h3 className="pt-2 font-serif text-xl font-bold text-primary">
              Our mission
            </h3>
            <blockquote className="border-l-4 border-accent pl-5 font-serif text-lg">
              Enable and facilitate students to become leaders in the AI
              industry and academia nationally and internationally, as well as
              to meet the pressing demands of the country in the various
              subareas and applications of AI.
            </blockquote>
          </div>
          <img
            src={publicUrl("/images/iith-building-1600.webp")}
            srcSet={`${publicUrl("/images/iith-building-800.webp")} 800w, ${publicUrl("/images/iith-building-1600.webp")} 1600w`}
            sizes="(min-width: 1024px) 580px, 100vw"
            width="1600"
            height="1067"
            alt="Seven-storey academic building on the IIT Hyderabad campus, with a paved path and palm trees in front"
            className="h-auto w-full rounded"
          />
        </div>
      </Section>

      <Section id="message-hod" title="Message from the Head" tinted>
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
          <div className="max-w-prose space-y-5">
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
              students with practical expertise and essential professional
              skills, ensuring they are well-prepared to tackle complex,
              real-world challenges.
            </p>
            <p>
              We invite you to explore collaboration opportunities with our
              department, whether through our placement drives, internships, or
              industry partnerships. Together, we can foster innovation, drive
              growth, and shape the future of artificial intelligence.
            </p>
            <p>
              We look forward to building meaningful partnerships and advancing
              AI research and development with you.
            </p>
          </div>
        </div>
      </Section>

      <Section id="courses-we-offer" title="Programs overview">
        <ul className="divide-y divide-line border-y border-line">
          {programmes.map((programme) => (
            <li
              key={programme.id}
              className="grid gap-1 py-5 sm:grid-cols-2 sm:gap-8"
            >
              <SmartLink
                href={`/programs#${programme.id}`}
                className="text-link text-lg"
              >
                {programme.name}
              </SmartLink>
              <span className="text-muted">{programme.duration}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="about-the-logo" title="About the logo" tinted>
        <div className="grid gap-8 md:grid-cols-[14rem_1fr] md:gap-12">
          <img
            src={publicUrl("/AI-dept-logo.svg")}
            alt="Department logo: the letters A and i, crossed by an arrow, inside a circle"
            width="224"
            height="204"
            loading="lazy"
            className="h-auto w-56 rounded"
          />
          <div className="max-w-prose space-y-5">
            <p>
              At first glance the logo looks like a very stylized AI, but there
              are deeper layers. The A has an arrow on it, a reference to linear
              algebra, which is used heavily in Artificial Intelligence. Its
              tilt also makes it recognizable as the Greek letter α; along with
              the i next to it, this represents a scaled indicator function, the
              primary component of an indicator random variable and a reference
              to probability theory.
            </p>
            <p>
              Combined with the circle outside, the logo is an abstract view of
              a constrained optimization problem, projected from higher
              dimensions into 2D. This is essentially what we do in Machine
              Learning when we look for the best hypothesis explaining the data
              within a limited (regularized) hypothesis space.
            </p>
            <p>
              The logo was designed by{" "}
              <SmartLink href="https://www.linkedin.com/in/xprienzo">
                Anubhav Kumar
              </SmartLink>
              , an M.Tech RA student in the Bayesian Reasoning And INtelligence
              research group. Read the{" "}
              <SmartLink href={`${SITE_ORIGIN}/about-the-logo/index.html`}>
                full note on the logo
              </SmartLink>
              .
            </p>
          </div>
        </div>
      </Section>
    </>
  );
};

export default AboutPage;
