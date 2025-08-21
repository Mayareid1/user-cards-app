import "./App.css";
import UserCard from "./components/UserCard";

function App() {
  return (
    <div className="App">
      <h1>User Cards</h1>
      <div className="cards-container">
        <UserCard
          name="Ahmed Hazem"
          role="Software Engineer"
          image="https://avatars.githubusercontent.com/u/9919?s=280&v=4"
        />

        <UserCard
          name="Mariam Ali"
          role="UI/UX Designer"
          image="https://cdn-icons-png.flaticon.com/512/2922/2922561.png"
        />

        <UserCard
          name="Abanob"
          role="Data Scientist"
          image="https://cdn-icons-png.flaticon.com/512/2922/2922510.png"
        />

        <UserCard
          name="Mayar Eid"
          role="Software Engineer"
          image="https://cdn-icons-png.flaticon.com/512/2922/2922656.png"
        />
      </div>
    </div>
  );
}

export default App;
