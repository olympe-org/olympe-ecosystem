import SectionTitle from "./SectionTitle";
import WebCard from "./WebCard";

const projects = [
  {
    inProgress: false,
    project: "Élysium",
    title: "Spotify Billions Club",
    stack: [
      "React18",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Redux Toolkit",
      "React Router",
      "Axios",
      "Jest",
    ],
    links: [
      { label: "voir le code", link: "https://elysium-code.olympe.center" },
      { label: "voir le site", link: "https://elysium.olympe.center" },
    ],
    metrics: [
      { value: "+ 1500", label: "musiques" },
      { value: "+ 860", label: "artistes" },
      { value: "+ 1150", label: "albums" },
    ],
    images: [
      { label: "Page d'accueil", image: "/images/elysium-preview-home.webp" },
      {
        label: "Toutes les musiques",
        image: "/images/elysium-preview-titles.webp",
      },
      {
        label: "Tous les artistes",
        image: "/images/elysium-preview-artists.webp",
      },
      {
        label: "Un artiste sélectionné",
        image: "/images/elysium-preview-artist.webp",
      },
      { label: "Tous les albums", image: "/images/elysium-preview-albums.webp" },
      {
        label: "Un album sélectionné",
        image: "/images/elysium-preview-album.webp",
      },
    ],
  },
];

export default function FrontendSection() {
  return (
    <section
      className="py-30 px-11 max-[900px]:py-16 max-[900px]:px-7.5"
      id="interfaces"
    >
      <SectionTitle
        eyebrow="Frontend"
        title="Interface"
      />
      <div className="flex flex-col gap-4 mt-16">
        {projects.map((project) => (
          <WebCard
            key={project.title}
            {...project}
          />
        ))}
      </div>
    </section>
  );
}
