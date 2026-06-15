import React from 'react';
import { ExternalLink, ClipboardList, Type, KeyRound, Newspaper, SearchCode, ListTodo } from 'lucide-react';

const APPS = [
  {
    title: 'TaskMint',
    description: 'A premium, feature-rich Todo application with custom categories, subtask checklists, and priority controls.',
    url: 'https://taskmint.netlify.app/',
    tag: 'Productivity',
    icon: <ListTodo size={22} className="app-icon text-emerald" />
  },
  {
    title: 'Code Formatter',
    description: 'Format your code snippets with a simple interface supporting multiple languages and themes.',
    url: 'https://devmint-tools.vercel.app/',
    tag: 'Developer',
    icon: <ClipboardList size={22} className="app-icon text-blue" />
  },
  {
    title: 'Word Utils',
    description: 'A handy suite of text and word utilities for quick formatting, cleanup, and content edits.',
    url: 'https://textmint.netlify.app/',
    tag: 'Text Helper',
    icon: <Type size={22} className="app-icon text-purple" />
  },
  {
    title: 'Password Manager',
    description: 'Generate secure passwords and manage them in a local vault with simple import/export support.',
    url: 'https://passgen-tools.vercel.app/',
    tag: 'Security',
    icon: <KeyRound size={22} className="app-icon text-green" />
  },
  {
    title: 'NewsPulse',
    description: 'Read latest headlines by category with a responsive news reader featuring bookmarks and dark mode.',
    url: 'https://getyournewspulse.netlify.app/',
    tag: 'Information',
    icon: <Newspaper size={22} className="app-icon text-orange" />
  },
  {
    title: 'Bing Cypress Search',
    description: 'A Cypress automation project for validating Bing search flows and end-to-end browser scenarios.',
    url: 'https://github.com/rahilshah3105/bing-cypress-search',
    tag: 'Automation',
    icon: <SearchCode size={22} className="app-icon text-red" />
  },
];

export default function DeveloperApps() {
  return (
    <div className="apps-page-container">
      <header className="apps-header">
        <h2>Recommended Apps</h2>
        <p>A curated list of external tools and platforms built for developers and power users.</p>
      </header>

      <div className="apps-grid">
        {APPS.map((app, idx) => (
          <a
            key={idx}
            href={app.url}
            target="_blank"
            rel="noopener noreferrer"
            className="developer-app-card"
          >
            <div className="developer-app-card-header">
              <div className="app-card-header-left">
                <div className="app-card-icon-wrapper">
                  {app.icon}
                </div>
                <div className="app-card-title-group">
                  <span className="app-card-tag">{app.tag}</span>
                  <h3 className="developer-app-card-title">{app.title}</h3>
                </div>
              </div>
              <ExternalLink size={16} className="card-external-icon" />
            </div>

            <p className="developer-app-card-description">
              {app.description}
            </p>
          </a>
        ))}
      </div>
    </div>
  );
}
