import React from 'react';
import { Button, Select, SelectItem, SelectItemGroup } from '@carbon/react';

export default function App() {
  return (
    <main style={{ padding: '2rem' }}>
      <div style={{ marginBottom: '2rem', maxWidth: '320px' }}>
        <Select
          id="example-switcher"
          labelText="Switch Example"
          defaultValue="http://localhost:5171"
          onChange={(e) => {
            if (e.target.value) window.location.href = e.target.value;
          }}
        >
          <SelectItemGroup label="Carbon v11">
            <SelectItem value="http://localhost:5171" text="v11 React (port 5171)" />
            <SelectItem value="http://localhost:5172" text="v11 Web Components (port 5172)" />
            <SelectItem value="http://localhost:5173" text="v11 Plain HTML (port 5173)" />
          </SelectItemGroup>
          <SelectItemGroup label="Carbon v12">
            <SelectItem value="http://localhost:5181" text="v12 React (port 5181)" />
            <SelectItem value="http://localhost:5182" text="v12 Web Components (port 5182)" />
            <SelectItem value="http://localhost:5183" text="v12 Angular (port 5183)" />
          </SelectItemGroup>
        </Select>
      </div>

      <Button onClick={() => alert('Carbon React v11 works')}>Button</Button>
    </main>
  );
}
