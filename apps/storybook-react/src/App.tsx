import { useState } from 'react';
import { Button } from './ds/Button';
import { Input } from './ds/Input';
import { Checkbox } from './ds/Checkbox';
import { CheckboxGroup } from './ds/CheckboxGroup';
import { Card } from './ds/Card';
import './App.css';

function App() {
    const [inputValue, setInputValue] = useState('');
    const [checked, setChecked] = useState(false);

    return (
        <div className="p-8 space-y-8 bg-slate-50 min-h-screen font-sans text-slate-900">
            <header>
                <h1 className="text-2xl font-bold mb-2">React Playbook</h1>
                <p className="text-slate-500">Verifying generated Native React components.</p>
            </header>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold border-b pb-2">Buttons</h2>
                <div className="flex gap-4 flex-wrap">
                    <Button variant="primary">Primary</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="link">Link</Button>
                    <Button variant="primary" disabled>Disabled</Button>
                </div>
                <div className="flex gap-4 items-center">
                    <Button size="sm">Small</Button>
                    <Button size="md">Medium</Button>
                    <Button size="lg">Large</Button>
                </div>
            </section>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold border-b pb-2">Inputs</h2>
                <div className="max-w-md space-y-4">
                    <Input
                        label="Username"
                        placeholder="Enter username"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                    />
                    <Input
                        label="Error State"
                        error
                        defaultValue="Invalid input"
                    />
                    <Input
                        label="Disabled"
                        disabled
                        placeholder="Cannot type here"
                    />
                </div>
            </section>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold border-b pb-2">Checkboxes</h2>
                <div className="flex flex-col gap-2">
                    <Checkbox
                        label="Accept Terms"
                        checked={checked}
                        onChange={(e) => setChecked(e.target.checked)}
                    />
                    <Checkbox label="Disabled Checked" checked disabled />
                    <Checkbox label="Disabled Unchecked" disabled />
                </div>
            </section>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold border-b pb-2">Checkbox Group</h2>
                <div className="max-w-md">
                    <CheckboxGroup label="Interests" direction="vertical">
                        <Checkbox label="Coding" />
                        <Checkbox label="Design" />
                        <Checkbox label="Music" />
                    </CheckboxGroup>
                </div>
                <div className="max-w-md">
                    <CheckboxGroup label="Notifications (Horizontal)" direction="horizontal">
                        <Checkbox label="Email" />
                        <Checkbox label="SMS" />
                        <Checkbox label="Push" />
                    </CheckboxGroup>
                </div>
            </section>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold border-b pb-2">Card</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card title="Interactive Card">
                        <p className="mb-4">This card uses the generated styles and structure.</p>
                        <Button variant="outline" size="sm">Action</Button>
                    </Card>
                    <Card title="Disabled Card" disabled>
                        <p>This content is disabled.</p>
                    </Card>
                </div>
            </section>
        </div>
    );
}

export default App;
