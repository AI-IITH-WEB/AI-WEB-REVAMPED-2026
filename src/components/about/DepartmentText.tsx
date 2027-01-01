import { publicUrl } from "@/utils/links";

/** Shared by the home page and the About the Department page. */
const DepartmentText = ({
  missionHeading: Heading = "h3",
  showPhoto = true,
}: {
  /** Level of the mission heading, which depends on the page around it. */
  missionHeading?: "h2" | "h3";
  /** The home page shows the photo in its banner instead. */
  showPhoto?: boolean;
}) => (
  <div className="space-y-5">
    <p>
      The Department of Artificial Intelligence (AI) at IIT Hyderabad, founded
      in 2019, is dedicated to providing cutting-edge academic programs that
      equip students with a deep understanding of AI theory and practical
      applications. With a strong focus on fostering innovation and research,
      the department aims to build a comprehensive ecosystem that nurtures
      future leaders and pioneers in the field of Artificial Intelligence.
    </p>
    <p>
      The department launched the BTech in AI program in 2019, making it the
      first of its kind in India and only the third globally, following similar
      initiatives at MIT and CMU.
    </p>
    <Heading className="pt-2">Our Mission</Heading>
    <blockquote className="border-l-4 border-accent pl-5 text-lg">
      <p>
        Enable and facilitate students to become leaders in the AI industry and
        academia nationally and internationally, as well as to meet the pressing
        demands of the country in the various subareas and applications of AI.
      </p>
    </blockquote>
    {showPhoto && (
      <img
        src={publicUrl("/images/iith-building-1600.webp")}
        srcSet={`${publicUrl("/images/iith-building-800.webp")} 800w, ${publicUrl("/images/iith-building-1600.webp")} 1600w`}
        sizes="(min-width: 808px) 768px, 100vw"
        width="1600"
        height="1067"
        alt="Seven-storey academic building on the IIT Hyderabad campus, with a paved path and palm trees in front"
        className="mx-auto h-auto w-full max-w-3xl rounded-md"
      />
    )}
  </div>
);

export default DepartmentText;
