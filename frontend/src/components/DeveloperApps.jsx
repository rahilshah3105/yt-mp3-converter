import React from 'react';
import { ExternalLink, Code, Image, Instagram, Newspaper, KeyRound, ClipboardList, Type, Briefcase, Wallet, Video, Download, Layers } from 'lucide-react';
import { getAllApps } from '../mint-ui/all-apps';

const ICONS = {
  code: <Code size={22} />,
  image: <Image size={22} />,
  instagram: <Instagram size={22} />,
  news: <Newspaper size={22} />,
  password: <KeyRound size={22} />,
  tasks: <ClipboardList size={22} />,
  text: <Type size={22} />,
  portfolio: <Briefcase size={22} />,
  salary: <Wallet size={22} />,
  video: <Video size={22} />,
  files: <Download size={22} />,
  extension: <Layers size={22} />,
};

const APPS = getAllApps();

export default function DeveloperApps() {
  return (
    <div className="apps-page-container">
      <header className="apps-header">
        <h2>All Projects</h2>
        <p>Explore every project in the Mint workspace.</p>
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
                {ICONS[app.iconKey] || <ExternalLink size={22} />}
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
