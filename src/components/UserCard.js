import "./UserCard.css";

function UserCard({ name, role, image }) {
  return (
    <div className="user-card">
      <img src={image} alt={name} className="user-image" />
      <h2>{name}</h2>
      <p>{role}</p>
    </div>
  );
}

export default UserCard;
