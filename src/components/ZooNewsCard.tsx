type ZooNewsCardProps = {
  title: string;
  description: string;
  image: string;
  date: string;
};

function ZooNewsCard({ title, description, image, date }: ZooNewsCardProps) {
  return (
    <article className="flex h-105 flex-col overflow-hidden rounded-3xl bg-surface shadow-sm cursor-grab active:cursor-grabbing">
      <img src={image} alt={title} className="h-56 w-full object-cover" />

      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm text-secondary">Published: {date}</p>

        <h2 className="mt-2 text-2xl font-bold text-primary">{title}</h2>

        <p className="mt-3 text-sm leading-6 text-gray-600">{description}</p>
      </div>
    </article>
  );
}

export default ZooNewsCard;
