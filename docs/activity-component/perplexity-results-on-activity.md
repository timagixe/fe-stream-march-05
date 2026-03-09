The <Activity> component, introduced in React 19.2, manages UI visibility by hiding content without fully unmounting it—preserving state like form inputs and scroll positions while pausing effects and updates to save resources.

Key Use Cases
Tabbed interfaces: Switch tabs without losing user inputs or scroll state in hidden tabs, unlike conditional rendering.

Multi-step forms: Maintain data across wizard steps (e.g., name in Step 1 stays when switching to Step 2).
​

Modals and sidebars: Keep nested sections interactive but deprioritized when hidden, integrating with View Transitions for smooth animations.
​
​

Basic Example
Here's a tabbed app example from official docs and tutorials:

jsx
import { Activity, useState } from 'react';

function HomeTab() {
const [text, setText] = useState('');
return <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type here..." />;
}

function ProfileTab() {
const [bio, setBio] = useState('');
return <textarea value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Bio..." />;
}

function App() {
const [activeTab, setActiveTab] = useState('home');
return (
<>
<button onClick={() => setActiveTab('home')}>Home</button>
<button onClick={() => setActiveTab('profile')}>Profile</button>
<Activity mode={activeTab === 'home' ? 'visible' : 'hidden'}>
<HomeTab />
</Activity>
<Activity mode={activeTab === 'profile' ? 'visible' : 'hidden'}>
<ProfileTab />
</Activity>
</>
);
}
Switching tabs hides the inactive one (mode="hidden"), but state persists—no re-entry needed.

Recommended Articles
Article Highlights Link
React 19.2 Blog Official intro with future modes planned. [react.dev/blog/2025/10/01/react-19-2]
​
Official Docs Detailed tab example and behavior explanation. [react.dev/reference/react/Activity]
​
Cybrosys Tutorial Tabbed UI code, when to use vs. alternatives. [cybrosys.com/blog/how-to-use-the-activity-component-in-react-192]
​
Premier Octet Multi-step form demo with effect cleanup logs. [premiieroctet.com/blog/en/activity-new-react-component]
​
DEV Community Deep Dive Effect orchestration, priority management. [dev.to/dikson_samuel_796bcf3d34f/a-deep-dive-into-reacts-new-component-hja]
​
