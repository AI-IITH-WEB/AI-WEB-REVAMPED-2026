import SmartLink from "@/components/common/SmartLink";
import { publicUrl } from "@/utils/links";
import PageTemplate from "@/components/layout/PageTemplate";
import { usePageMeta } from "@/hooks/usePageMeta";

const LogoPage = () => {
  usePageMeta(
    "About the Logo",
    "Meaning of the logo of the Department of Artificial Intelligence, IIT Hyderabad.",
    "/about/logo",
  );

  return (
    <PageTemplate
      title="About the Logo"
      parent={{ title: "About", path: "/about" }}
    >
      <div className="grid gap-8 md:grid-cols-[14rem_1fr] md:gap-12">
        <img
          src={publicUrl("/AI-dept-logo.svg")}
          alt="Department logo: the letters A and i, crossed by an arrow, inside a circle"
          width="224"
          height="204"
          loading="lazy"
          className="h-auto w-56 rounded"
        />
        <div className="space-y-5">
          <p>
            At first glance the logo looks like a very stylized AI, but there
            are deeper layers. The A has an arrow on it, a reference to linear
            algebra, which is used heavily in Artificial Intelligence. Its tilt
            also makes it recognizable as the Greek letter α; along with the i
            next to it, this represents a scaled indicator function, the primary
            component of an indicator random variable and a reference to
            probability theory.
          </p>
          <p>
            Combined with the circle outside, the logo is an abstract view of a
            constrained optimization problem, projected from higher dimensions
            into 2D. This is essentially what we do in Machine Learning when we
            look for the best hypothesis explaining the data within a limited
            (regularized) hypothesis space.
          </p>
          <p>
            The logo was designed by{" "}
            <SmartLink href="https://www.linkedin.com/in/xprienzo">
              Anubhav Kumar
            </SmartLink>
            , an M.Tech RA student in the Bayesian Reasoning And INtelligence
            research group.
          </p>
        </div>
      </div>
      <section
        aria-labelledby="full-note"
        className="mt-10 space-y-5 border-t border-line pt-10"
      >
        <h2 id="full-note">The Full Note on the Logo</h2>
        <h3>The Department Logo</h3>
        <p>
          The department logo was designed by{" "}
          <SmartLink href="https://www.linkedin.com/in/xprienzo">
            Anubhav Kumar
          </SmartLink>
          . Anubhav is a second-year M.Tech RA student, working under Dr. P.K.
          Srijith in the Bayesian Reasoning And INtelligence research group.
          He&rsquo;s interested in the theoretical side of ML, in particular
          probabilistic machine learning and Bayesian methods, and their
          applications in the real world. He believes that it is our duty to
          give back to the community, and hopes to make a positive splash for
          humanity with his work.
        </p>
        <h3>About the Logo</h3>
        <p>
          While at a first glace the logo might look like a very stylized AI,
          but there&rsquo;s deeper layers! One of the first things one might
          notice is that the A has an arrow on it, this is a reference to linear
          algebra, something very heavily used in Artificial Intelligence. If
          you look closely, the tilt on makes it easily recognizable as the
          greek letter α, along with the i next to it, this is to represent a
          scaled indicator function, the primary component of an indicator
          random variable. This is a reference to probability theory, which is
          also at the heart of almost everything AI.
        </p>
        <p>
          However, when you combine all these with the circle outside, this is
          an abstract view of a constrained optimization problem! Since we just
          have two dimensions on the logo, this is projection of the higher
          dimensional constrained optimization happening into 2D. These kinds of
          optimizations are very important for all sorts of model training and
          selection, since this is essentially what we do in Machine Learning
          when we try to find the best possible hypothesis explaining the data
          while being in a limited (regularized) hypothesis space
        </p>
      </section>
    </PageTemplate>
  );
};

export default LogoPage;
