import { useState } from 'react';
import { Badge, Button, Input } from '@d3labs-io/ui-library';

function App() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 360, padding: 32 }}
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
      onReset={() => setSubmitted(false)}
    >
      <Badge>Active</Badge>

      <label htmlFor="email">Email</label>
      <Input
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="Enter your email"
        required
        onChange={() => setSubmitted(false)}
      />

      <div style={{ display: 'flex', gap: 12 }}>
        <Button type="submit">Continue</Button>
        <Button type="reset" variant="secondary">Cancel</Button>
      </div>

      <p role="status" style={{ margin: 0 }}>
        {submitted ? 'Email validated. This demo does not send data.' : ''}
      </p>
    </form>
  );
}

export default App;
