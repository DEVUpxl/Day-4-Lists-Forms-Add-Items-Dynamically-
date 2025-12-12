function Card({ title, description, category }) {
  return (
    <div>
      <h2>{title}</h2>
      <p>{description}</p>
      <span>{category}</span>
    </div>
  );
}

export default Card;
