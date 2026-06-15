import Link from "next/link";

interface ProjectItem {
  id: string | number;
  image: string;
  name: string;
  category: string;
}

interface ProjectProps {
  item: ProjectItem;
}

export default function Project({ item }: ProjectProps) {
  return (
    <Link
      href={`/project/${item.id}`}
      className="flex flex-col items-center text-center group cursor-pointer">
      <div className="mb-8 relative overflow-hidden rounded-2xl">
        <img
          className="group-hover:scale-110 transition-all duration-500"
          src={item.image}
          alt={item.name}
        />
      </div>
      <p className="capitalize text-accent text-sm mb-3">{item.category}</p>
      <h3 className="text-2xl font-semibold capitalize mb-3 group-hover:text-accent transition-all text-white">
        {item.name}
      </h3>
    </Link>
  );
}
