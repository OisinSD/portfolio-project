function DemoModal({ apiUrl, project, analyticsError, onClose }) {
  return (
    <div className="demo-modal" role="dialog" aria-modal="true" aria-labelledby="demo-title">
      <button className="modal-backdrop" type="button" aria-label="Close demo" onClick={onClose} />
      <div className="modal-panel">
        <header className="modal-header">
          <div>
            <p className="modal-kicker">Live project</p>
            <h2 id="demo-title">{project.projectName}</h2>
          </div>
          <button type="button" className="modal-close" onClick={onClose}>Close ×</button>
        </header>
        {analyticsError && (
          <p className="analytics-note">The project opened, but its view could not be recorded.</p>
        )}
        <iframe
          title={`${project.projectName} demo`}
          src={`${apiUrl}/api/proxy/${encodeURIComponent(project.slug)}`}
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
        />
      </div>
    </div>
  );
}

export default DemoModal;
