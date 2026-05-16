import { useState } from "react";
import { Button, Card, Modal } from "./components";
import "./App.css";

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <div className="container">
      <h1>React Components Library</h1>

      <div className="row">
        <Button variant="primary">
          Primary
        </Button>

        <Button variant="secondary">
          Secondary
        </Button>

        <Button variant="outline">
          Outline
        </Button>
      </div>

      <div className="row">
        <Card
          title="Profile Card"
          desc="Reusable profile component"
        />

        <Card
          title="Product Card"
          desc="Reusable product component"
        />
      </div>

      <Button
        variant="primary"
        onClick={() => setOpen(true)}
      >
        Open Modal
      </Button>

      <Modal
        open={open}
        setOpen={setOpen}
      />
    </div>
  );
}